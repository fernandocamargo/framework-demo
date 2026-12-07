const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const {
  mkdirSync,
  mkdtempSync,
  realpathSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} = require("node:fs");
const { tmpdir } = require("node:os");
const path = require("node:path");
const { test } = require("node:test");

test("the typed layer check reports unsafe values at their original source positions", (t) => {
  const cwd = mkdtempSync(path.join(tmpdir(), "framework-typed-lint-"));
  const component = path.join(cwd, "src/components/example");

  t.after(() => rmSync(cwd, { force: true, recursive: true }));
  mkdirSync(component, { recursive: true });
  writeFileSync(
    path.join(component, "render.tsx"),
    "export default () => null;",
  );
  writeFileSync(
    path.join(cwd, "runtime.d.ts"),
    "export type AsyncInjection<C, S> = { services: { read(): string } };\n" +
      "export type ReadInjection<C, S, P> = AsyncInjection<C, S>;\n" +
      "export type Clients<T> = T;\nexport type ServiceTree<T> = T;",
  );
  writeFileSync(
    path.join(cwd, "tsconfig.json"),
    JSON.stringify({
      compilerOptions: {
        jsx: "preserve",
        paths: { framework: ["./runtime.d.ts"] },
        plugins: [{ name: "framework-typescript-plugin", root: "src" }],
        strict: true,
        types: [],
      },
      include: ["src"],
    }),
  );

  const source =
    "export default ({ services }) => JSON.parse(services.read()).missing();";

  writeFileSync(path.join(component, "async.ts"), source);

  const checked = spawnSync(
    process.execPath,
    [path.join(__dirname, "check.cjs"), "-p", cwd],
    { encoding: "utf8" },
  );

  assert.equal(checked.status, 1, checked.stderr);
  assert.match(
    checked.stderr,
    new RegExp(
      `async\\.ts:1:${source.indexOf("missing") + 1}:.*no-unsafe-member-access`,
    ),
  );
});

test("a placeholder and an error fallback read the props their component declares, and the locale", (t) => {
  const cwd = mkdtempSync(path.join(tmpdir(), "framework-fallback-types-"));
  const component = path.join(cwd, "src/components/card");
  const types = path.join(__dirname, "../runtime/types.ts");

  t.after(() => rmSync(cwd, { force: true, recursive: true }));
  mkdirSync(component, { recursive: true });
  writeFileSync(
    path.join(cwd, "runtime.d.ts"),
    `export * from ${JSON.stringify(types)};\n`,
  );
  writeFileSync(
    path.join(cwd, "tsconfig.json"),
    JSON.stringify({
      compilerOptions: {
        allowImportingTsExtensions: true,
        jsx: "preserve",
        lib: ["ES2023", "DOM"],
        module: "esnext",
        moduleResolution: "bundler",
        noEmit: true,
        paths: { framework: ["./runtime.d.ts"] },
        plugins: [{ name: "framework-typescript-plugin", root: "src" }],
        strict: true,
        target: "ES2023",
        types: [],
      },
      include: ["src"],
    }),
  );
  writeFileSync(
    path.join(component, "types.ts"),
    "export type Props = { label: string };\n",
  );
  writeFileSync(
    path.join(component, "render.tsx"),
    "export default ({ label }) => label;\n",
  );
  writeFileSync(
    path.join(component, "placeholder.tsx"),
    'export default ({ className, label, locale }) => [className, label, locale].join(" ");\n',
  );
  writeFileSync(
    path.join(component, "error.tsx"),
    "export default ({ error: { message }, label, intl: { formatNumber }, resetErrorBoundary }) => [label, message, formatNumber(1), typeof resetErrorBoundary].join(': ');\n",
  );

  const checked = spawnSync(
    process.execPath,
    [path.join(__dirname, "check.cjs"), "-p", cwd],
    { encoding: "utf8" },
  );

  assert.equal(checked.status, 0, checked.stderr);
});

test("a quick fix asked for where the editor shows the error comes back, at the source as written", (t) => {
  const ts = require("typescript");

  const init = require("./index.cjs");
  const cwd = mkdtempSync(path.join(tmpdir(), "framework-code-fix-"));
  const component = path.join(cwd, "src/components/card");
  const file = path.join(component, "render.tsx");
  const source = "export default ({ className }) => className.toUppercase();\n";

  t.after(() => rmSync(cwd, { force: true, recursive: true }));
  mkdirSync(component, { recursive: true });
  writeFileSync(file, source);

  const options = {
    allowImportingTsExtensions: true,
    lib: ["lib.es2023.d.ts", "lib.dom.d.ts"],
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    noEmit: true,
    paths: { framework: [path.join(__dirname, "../runtime/types.ts")] },
    strict: true,
    target: ts.ScriptTarget.ES2022,
    types: [],
  };

  const host = {
    directoryExists: (name) => ts.sys.directoryExists(name),
    fileExists: (name) => ts.sys.fileExists(name),
    getCompilationSettings: () => options,
    getCurrentDirectory: () => cwd,
    getDefaultLibFileName: ts.getDefaultLibFilePath,
    getScriptFileNames: () => [file],
    getScriptSnapshot: (name) => {
      const text = ts.sys.readFile(name);

      return text === undefined
        ? undefined
        : ts.ScriptSnapshot.fromString(text);
    },
    getScriptVersion: () => "1",
    readDirectory: (...parameters) => ts.sys.readDirectory(...parameters),
    readFile: (name) => ts.sys.readFile(name),
  };

  const service = ts.createLanguageService(host);

  t.after(() => service.dispose());

  const proxy = init({ typescript: ts }).create({
    config: { root: "src" },
    languageService: service,
    languageServiceHost: host,
    project: {
      getProjectName: () => path.join(cwd, "tsconfig.json"),
      projectService: { logger: { info() {} } },
    },
  });

  const misspelled = proxy
    .getSemanticDiagnostics(file)
    .find((diagnostic) => diagnostic.code === 2551);

  assert.ok(misspelled);
  assert.equal(misspelled.start, source.indexOf("toUppercase"));

  const fixes = proxy.getCodeFixesAtPosition(
    file,
    misspelled.start,
    misspelled.start + misspelled.length,
    [2551],
    {},
    {},
  );

  const [change] = fixes.flatMap((fix) =>
    fix.changes.flatMap((changed) => changed.textChanges),
  );

  assert.ok(change);

  const fixed =
    source.slice(0, change.span.start) +
    change.newText +
    source.slice(change.span.start + change.span.length);

  assert.equal(
    fixed,
    "export default ({ className }) => className.toUpperCase();\n",
  );
});

// The Elm review: an event a folder's flow sends is one its chart
// names in a transition, so a misspelt name fails the check.
test("a flow is sent only the events its chart's transitions name", (t) => {
  const cwd = mkdtempSync(path.join(tmpdir(), "framework-event-types-"));
  const component = path.join(cwd, "src/components/drawer");
  const types = path.join(__dirname, "../runtime/types.ts");

  t.after(() => rmSync(cwd, { force: true, recursive: true }));
  mkdirSync(component, { recursive: true });
  writeFileSync(
    path.join(cwd, "runtime.d.ts"),
    `export * from ${JSON.stringify(types)};\n`,
  );
  writeFileSync(
    path.join(cwd, "tsconfig.json"),
    JSON.stringify({
      compilerOptions: {
        allowImportingTsExtensions: true,
        jsx: "preserve",
        lib: ["ES2023", "DOM"],
        module: "esnext",
        moduleResolution: "bundler",
        noEmit: true,
        paths: { framework: ["./runtime.d.ts"] },
        plugins: [{ name: "framework-typescript-plugin", root: "src" }],
        strict: true,
        target: "ES2023",
        types: [],
      },
      include: ["src"],
    }),
  );
  writeFileSync(
    path.join(component, "state.ts"),
    'export default () => ({ closed: { on: { open: { target: "opened" } } }, opened: { on: { close: { target: "closed" } }, states: { idle: { on: { pick: { target: "idle" } } } } } });\n',
  );
  writeFileSync(
    path.join(component, "render.tsx"),
    "export default ({ handlers, state }) => <button onClick={handlers.open}>{String(state.opened)}</button>;\n",
  );

  const check = () =>
    spawnSync(
      process.execPath,
      [path.join(__dirname, "check.cjs"), "-p", cwd],
      {
        encoding: "utf8",
      },
    );

  writeFileSync(
    path.join(component, "handlers.ts"),
    'export const open = ({ state }) => () => state.send({ type: "opne" });\n',
  );

  const misspelt = check();

  assert.notEqual(misspelt.status, 0);
  assert.match(misspelt.stdout + misspelt.stderr, /"opne"/);

  writeFileSync(
    path.join(component, "handlers.ts"),
    'export const open = ({ state }) => () => state.send({ type: "open" });\nexport const pick = ({ state }) => () => state.send({ type: "pick" });\n',
  );

  const named = check();

  assert.equal(named.status, 0, named.stdout + named.stderr);
});

// What an event carries: types.ts's `Events` type says it, for what the
// render sends and for the checks and changes of the transitions that name the event.
test("an event carries what the flow's Events type declares, and a check receives the event of its transition", (t) => {
  const cwd = mkdtempSync(path.join(tmpdir(), "framework-event-payloads-"));
  const component = path.join(cwd, "src/components/drawer");
  const types = path.join(__dirname, "../runtime/types.ts");

  t.after(() => rmSync(cwd, { force: true, recursive: true }));
  mkdirSync(component, { recursive: true });
  writeFileSync(
    path.join(cwd, "runtime.d.ts"),
    `export * from ${JSON.stringify(types)};\n`,
  );
  writeFileSync(
    path.join(cwd, "tsconfig.json"),
    JSON.stringify({
      compilerOptions: {
        allowImportingTsExtensions: true,
        jsx: "preserve",
        lib: ["ES2023", "DOM"],
        module: "esnext",
        moduleResolution: "bundler",
        noEmit: true,
        paths: { framework: ["./runtime.d.ts"] },
        plugins: [{ name: "framework-typescript-plugin", root: "src" }],
        strict: true,
        target: "ES2023",
        types: [],
      },
      include: ["src"],
    }),
  );
  writeFileSync(
    path.join(component, "render.tsx"),
    "export default ({ handlers, state }) => <button onClick={handlers.open}>{String(state.opened)}</button>;\n",
  );

  writeFileSync(
    path.join(component, "types.ts"),
    "export type Events = { pick: { id: string } };\n",
  );

  const flow = (checks) =>
    writeFileSync(
      path.join(component, "state.ts"),
      `${checks}\nexport default () => ({ closed: { on: { open: { guard: isOpening, target: "opened" } } }, opened: { invoke: { onDone: { actions: keep }, src: undefined as never }, on: { pick: { actions: choose, target: "opened" } } } });\n`,
    );

  const handlers = (sent) =>
    writeFileSync(
      path.join(component, "handlers.ts"),
      `export const open = ({ state }) => () => state.send({ type: "open" });\nexport const pick = ({ state }) => () => state.send(${sent});\n`,
    );

  const check = () =>
    spawnSync(
      process.execPath,
      [path.join(__dirname, "check.cjs"), "-p", cwd],
      {
        encoding: "utf8",
      },
    );

  const typed =
    "export const isOpening = ({ event: { type } }) => type === 'open';\nexport const choose = ({ event: { id } }) => ({ chosen: id.toUpperCase() });\nexport const keep = ({ event: { output } }) => ({ kept: output });";

  flow(typed);
  handlers('{ id: "first", type: "pick" }');

  const declared = check();

  assert.equal(declared.status, 0, declared.stdout + declared.stderr);

  handlers('{ type: "pick" }');

  const missing = check();

  assert.notEqual(missing.status, 0);
  assert.match(missing.stdout + missing.stderr, /'id'/);

  writeFileSync(
    path.join(component, "handlers.ts"),
    'export const open = ({ state }) => () => state.send({ id: "first", type: "open" });\n',
  );

  const carriesNothing = check();

  assert.notEqual(carriesNothing.status, 0);
  assert.match(carriesNothing.stdout + carriesNothing.stderr, /'id'/);

  handlers('{ id: "first", type: "pick" }');
  flow(
    typed.replace(
      "({ event: { type } }) => type === 'open'",
      "({ event: { id } }) => id !== ''",
    ),
  );

  const wrongEvent = check();

  assert.notEqual(wrongEvent.status, 0);
  assert.match(wrongEvent.stdout + wrongEvent.stderr, /state\.ts/);
});

const verifyRoutes = (context) => {
  const cwd = mkdtempSync(path.join(tmpdir(), "framework-route-types-"));
  const report = path.join(cwd, "src/components/app/routes/report");
  const trades = path.join(report, "components/trades");

  context.after(rmSync.bind(undefined, cwd, { force: true, recursive: true }));
  mkdirSync(trades, { recursive: true });
  mkdirSync(path.join(report, "routes/detail"), { recursive: true });
  writeFileSync(
    path.join(report, "routes/detail/render.tsx"),
    "export default () => null;",
  );
  writeFileSync(
    path.join(cwd, "src/components/app/render.tsx"),
    "export default ({ routes: { outlet } }) => outlet;",
  );
  writeFileSync(
    path.join(cwd, "runtime.d.ts"),
    `export * from ${JSON.stringify(path.join(__dirname, "../runtime/types.ts"))};\n`,
  );
  writeFileSync(
    path.join(cwd, "tsconfig.json"),
    JSON.stringify({
      compilerOptions: {
        allowImportingTsExtensions: true,
        jsx: "preserve",
        lib: ["ES2023", "DOM"],
        module: "esnext",
        moduleResolution: "bundler",
        noEmit: true,
        paths: { framework: ["./runtime.d.ts"] },
        plugins: [{ name: "framework-typescript-plugin", root: "src" }],
        strict: true,
        target: "ES2023",
        types: [],
      },
      include: ["src"],
    }),
  );
  writeFileSync(
    path.join(report, "async.ts"),
    'export default async () => ({ places: ["Berlin"], rates: [1], trades: ["recent"] });',
  );
  writeFileSync(
    path.join(report, "render.tsx"),
    "export default ({ label, routes: { data: { rates }, outlet } }) => outlet ?? label + rates[0].toFixed();",
  );
  writeFileSync(
    path.join(report, "props.ts"),
    "export default ({ routes: { data: { places, rates }, outlet } }) => ({ label: places[0].toUpperCase() + rates[0].toFixed(), content: outlet });",
  );
  writeFileSync(
    path.join(trades, "render.tsx"),
    "export default ({ feed }) => feed;",
  );
  writeFileSync(
    path.join(trades, "props.ts"),
    "export default ({ routes: { data: { trades } } }) => ({ feed: trades[0].toUpperCase() });",
  );

  const panel = path.join(trades, "components/panel");
  mkdirSync(panel, { recursive: true });
  writeFileSync(
    path.join(panel, "async.ts"),
    'export default async () => "feed";',
  );
  writeFileSync(
    path.join(panel, "render.tsx"),
    "export default ({ routes: { data } }) => data.toUpperCase();",
  );

  for (const layer of ["error", "placeholder"]) {
    writeFileSync(
      path.join(report, `${layer}.tsx`),
      "export default ({ routes: { outlet } }) => outlet;",
    );
    writeFileSync(
      path.join(panel, `${layer}.tsx`),
      "export default ({ className }) => className;",
    );
  }

  const valid = spawnSync(
    process.execPath,
    [path.join(__dirname, "check.cjs"), "-p", cwd],
    { encoding: "utf8" },
  );

  assert.equal(valid.status, 0, valid.stdout + valid.stderr);

  writeFileSync(
    path.join(report, "props.ts"),
    "export default ({ async, routes: { data: { missing } } }) => ({ label: missing });",
  );
  writeFileSync(
    path.join(trades, "props.ts"),
    "export default ({ routes: { data: { missing }, outlet } }) => ({ feed: missing, content: outlet });",
  );
  writeFileSync(
    path.join(report, "render.tsx"),
    "export default ({ async }) => async;",
  );

  for (const directory of [report, panel])
    for (const layer of ["error", "placeholder"])
      writeFileSync(
        path.join(directory, `${layer}.tsx`),
        "export default ({ routes: { data } }) => data;",
      );

  const invalid = spawnSync(
    process.execPath,
    [path.join(__dirname, "check.cjs"), "-p", cwd],
    { encoding: "utf8" },
  );

  const diagnostics = invalid.stdout + invalid.stderr;

  assert.notEqual(invalid.status, 0);
  assert.match(diagnostics, /report\/props\.ts/);
  assert.match(diagnostics, /trades\/props\.ts/);
  assert.match(diagnostics, /Property 'missing' does not exist/);
  assert.match(diagnostics, /Property 'outlet' does not exist/);
  assert.match(diagnostics, /Property 'async' does not exist/);

  for (const folder of ["report", "panel"])
    for (const layer of ["error", "placeholder"])
      assert.match(
        diagnostics,
        new RegExp(
          `${folder}/${layer}\\.tsx.*Property '(data|routes)' does not exist`,
        ),
      );
};

test(
  "Report and trades infer awaited route data, reject wrong fields, and receive no async",
  verifyRoutes,
);

module.exports.verifyRoutes = verifyRoutes;

const verifyChains = (context) => {
  const project = mkdtempSync(
    path.join(tmpdir(), "framework-optional-chains-"),
  );

  const component = path.join(project, "src/components/example");

  const sources = [
    ["export default ({ i18n }) => i18n?.title;", true],
    [
      "export default ({ i18n }: { i18n: { title: string } }) => i18n?.title;",
      true,
    ],
    [
      "export default ({ i18n }: { i18n: undefined | { title: string } }) => i18n?.title;",
      false,
    ],
    [
      "export default ({ i18n }: { i18n: null | { title: string } }) => i18n?.title;",
      false,
    ],
    [
      "export default ({ i18n }: { i18n: { title: string } }) => i18n?.['title'];",
      true,
    ],
    [
      "export default ({ i18n }: { i18n: { format(): string } }) => i18n.format?.();",
      true,
    ],
    [
      "export default ({ i18n }: { i18n: { format?: () => string } }) => i18n.format?.();",
      false,
    ],
  ];

  context.after(
    rmSync.bind(undefined, project, { force: true, recursive: true }),
  );
  mkdirSync(component, { recursive: true });
  writeFileSync(
    path.join(project, "runtime.d.ts"),
    `export * from ${JSON.stringify(path.join(__dirname, "../runtime/types.ts"))};\n`,
  );
  writeFileSync(
    path.join(project, "tsconfig.json"),
    JSON.stringify({
      compilerOptions: {
        allowImportingTsExtensions: true,
        jsx: "preserve",
        lib: ["ES2023", "DOM"],
        module: "esnext",
        moduleResolution: "bundler",
        noEmit: true,
        paths: { framework: ["./runtime.d.ts"] },
        plugins: [{ name: "framework-typescript-plugin", root: "src" }],
        strict: true,
        target: "ES2023",
        types: [],
      },
      include: ["src"],
    }),
  );

  for (const [position, [source]] of sources.entries()) {
    const directory = path.join(component, String(position));
    mkdirSync(directory, { recursive: true });
    writeFileSync(path.join(directory, "render.tsx"), source);
    writeFileSync(
      path.join(directory, "i18n.ts"),
      'export default { title: "Ready" };',
    );
  }

  const checked = spawnSync(
    process.execPath,
    [path.join(__dirname, "check.cjs"), "-p", project],
    { encoding: "utf8" },
  );

  assert.equal(checked.status, 1, checked.stderr);
  const diagnostics = checked.stderr.trim().split("\n");
  assert.equal(diagnostics.length, 4, checked.stderr);

  for (const [position, [source, unnecessary]] of sources.entries()) {
    const diagnostic = diagnostics.find(
      hasLocation.bind(undefined, `example/${position}/render.tsx:`),
    );

    assert.equal(Boolean(diagnostic), unnecessary, source);

    if (unnecessary)
      assert.match(
        diagnostic,
        new RegExp(
          `render\\.tsx:1:${source.indexOf("?.") + 1}: Unnecessary optional chain on a non-nullish value\\. \\(framework/no-unnecessary-optional-chain\\)`,
        ),
      );
  }
};

const hasLocation = (location, diagnostic) => diagnostic.includes(location);

test(
  "optional chains use injected types and preserve annotated and nullable diagnostics at source positions",
  verifyChains,
);

module.exports.hasLocation = hasLocation;

module.exports.verifyChains = verifyChains;

const writeAddress = (root, [file, code]) => {
  const target = path.join(root, file);
  mkdirSync(path.dirname(target), { recursive: true });
  writeFileSync(target, code);
};

const verifyAddressTypes = (context) => {
  const root = mkdtempSync(path.join(tmpdir(), "framework-address-types-"));
  context.after(rmSync.bind(undefined, root, { force: true, recursive: true }));
  const route = "src/components/app/routes/:tenant/routes/:name";
  const child = `${route}/components/child`;

  const source =
    "export default ({ params: { tenant, name }, search: { days } }) => Promise.resolve([tenant satisfies string, name satisfies string, days satisfies string | undefined]);\n";

  const layerSource =
    "export default ({ params: { tenant, name }, search: { days } }) => ({ address: [tenant satisfies string, name satisfies string, days satisfies string | undefined].join(':') });\n";

  const files = {
    [`${child}/async/index.ts`]: source,
    [`${child}/error.tsx`]: layerSource,
    [`${child}/handlers.ts`]:
      "export const choose = ({ params: { tenant, name }, search: { days } }) => String.bind(undefined, tenant + name + (days ?? ''));\n",
    [`${child}/placeholder.tsx`]: layerSource,
    [`${child}/props.ts`]: layerSource,
    [`${child}/render.tsx`]: layerSource,
    [`${child}/state.ts`]:
      "export default ({ params: { tenant, name }, search: { days } }) => ({ [tenant + name + (days ?? '')]: {} });\n",
    [`${route}/async.ts`]: source,
    [`${route}/render.tsx`]: "export default () => null;\n",
    [`${route}/routes/:later/render.tsx`]: "export default () => null;\n",
    "runtime.d.ts": `export * from ${JSON.stringify(path.join(__dirname, "../runtime/types.ts"))};\n`,
    "src/components/app/render.tsx": "export default () => null;\n",
    "src/components/app/routes/:tenant/render.tsx":
      "export default () => null;\n",
    "tsconfig.json": JSON.stringify({
      compilerOptions: {
        allowImportingTsExtensions: true,
        jsx: "preserve",
        lib: ["ES2023", "DOM"],
        module: "esnext",
        moduleResolution: "bundler",
        noEmit: true,
        paths: { framework: ["./runtime.d.ts"] },
        plugins: [{ name: "framework-typescript-plugin", root: "src" }],
        strict: true,
        target: "ES2023",
        types: [],
      },
      include: ["src"],
    }),
  };

  Object.entries(files).forEach(writeAddress.bind(undefined, root));

  const valid = spawnSync(
    process.execPath,
    [path.join(__dirname, "check.cjs"), "-p", root],
    { encoding: "utf8" },
  );

  assert.equal(valid.status, 0, valid.stderr);

  const refused =
    "export default ({ params: { name, missing, later }, search: { days } }) => Promise.resolve([name satisfies number, missing, later, days satisfies string, days.toFixed()]);\n";

  writeAddress(root, [`${route}/async.ts`, refused]);
  writeAddress(root, [`${child}/async/index.ts`, refused]);

  for (const layer of [
    "render.tsx",
    "props.ts",
    "placeholder.tsx",
    "error.tsx",
    "state.ts",
  ])
    writeAddress(root, [`${child}/${layer}`, refused]);

  writeAddress(root, [
    `${child}/handlers.ts`,
    refused.replace("export default", "export const choose ="),
  ]);

  const invalid = spawnSync(
    process.execPath,
    [path.join(__dirname, "check.cjs"), "-p", root],
    { encoding: "utf8" },
  );

  assert.equal(invalid.status, 1, invalid.stderr);
  assert.match(invalid.stderr, /Property 'missing' does not exist/);
  assert.match(invalid.stderr, /Property 'later' does not exist/);
  assert.match(invalid.stderr, /string.*number/);
  assert.match(invalid.stderr, /string \| undefined/);
  assert.match(invalid.stderr, /toFixed/);
  assert.match(invalid.stderr, /child\/async\/index.ts/);
};

module.exports.verifyAddressTypes = verifyAddressTypes;

module.exports.writeAddress = writeAddress;

test(
  "read and layer types accept ancestor parameters and optional search values, and refuse other names and types",
  verifyAddressTypes,
);

const verifyRouteHookTypes = (context) => {
  const root = mkdtempSync(path.join(tmpdir(), "framework-route-hook-types-"));
  context.after(rmSync.bind(undefined, root, { force: true, recursive: true }));
  symlinkSync(
    path.join(__dirname, "../../node_modules"),
    path.join(root, "node_modules"),
    "junction",
  );
  const component = "src/components/dialog";

  const sources = {
    [`${component}/handlers.ts`]:
      'import { close as dismiss } from "./helpers"; export const close = ({ routes: { navigate } }) => dismiss.bind(undefined, navigate); export const filter = ({ routes: { searchParams: [parameters, setParameters] } }) => setParameters.bind(undefined, { category: parameters.get("category") ?? "books" }, { replace: true });',
    [`${component}/helpers.ts`]:
      'export const close = (navigate: ReturnType<typeof import("react-router").useNavigate>) => { navigate("/catalogue", { replace: true }); navigate(-1); };',
    [`${component}/render.tsx`]: "export default () => null;",
    [`${component}/state.ts`]:
      'export const close = (navigate: ReturnType<typeof import("react-router").useNavigate>) => { navigate("/catalogue", { replace: true }); }; export default ({ routes: { navigate, location } }) => ({ open: { exit: close.bind(undefined, navigate) }, [location.pathname]: {} });',
    "runtime.d.ts": `export * from ${JSON.stringify(path.join(__dirname, "../runtime/types.ts"))};`,
    "tsconfig.json": JSON.stringify({
      compilerOptions: {
        allowImportingTsExtensions: true,
        jsx: "preserve",
        lib: ["ES2023", "DOM"],
        module: "esnext",
        moduleResolution: "bundler",
        noEmit: true,
        paths: {
          framework: ["./runtime.d.ts"],
        },
        plugins: [{ name: "framework-typescript-plugin", root: "src" }],
        strict: true,
        target: "ES2023",
        types: [],
      },
      include: ["src"],
    }),
  };

  Object.entries(sources).forEach(writeAddress.bind(undefined, root));

  const valid = spawnSync(
    process.execPath,
    [path.join(__dirname, "check.cjs"), "-p", root],
    { encoding: "utf8" },
  );

  assert.equal(valid.status, 0, valid.stdout + valid.stderr);

  writeAddress(root, [
    `${component}/handlers.ts`,
    "export const close = ({ routes: { navigate } }) => navigate(true); export const filter = ({ routes: { searchParams: [parameters, setParameters] } }) => setParameters(42); export const refuse = ({ routes: { missing, link, useNavigate, match, href } }) => missing;",
  ]);
  writeAddress(root, [
    `${component}/state.ts`,
    "export default ({ routes: { navigate, missing } }) => ({ [String(navigate({ replace: true }))]: {} });",
  ]);

  const invalid = spawnSync(
    process.execPath,
    [path.join(__dirname, "check.cjs"), "-p", root],
    { encoding: "utf8" },
  );

  assert.equal(invalid.status, 1, invalid.stdout + invalid.stderr);
  assert.match(invalid.stderr, /handlers.ts.*No overload matches/);
  assert.match(invalid.stderr, /handlers.ts.*42.*not assignable/);
  assert.match(invalid.stderr, /state.ts.*No overload matches/);

  for (const key of ["missing", "link", "useNavigate", "match", "href"])
    assert.match(
      invalid.stderr,
      new RegExp(`Property '${key}' does not exist`),
    );
};

module.exports.verifyRouteHookTypes = verifyRouteHookTypes;

test(
  "route hook types preserve navigation and search APIs and refuse invalid calls and names",
  verifyRouteHookTypes,
);

const verifyAccessTypes = (context) => {
  const root = mkdtempSync(path.join(tmpdir(), "framework-access-types-"));
  context.after(rmSync.bind(undefined, root, { force: true, recursive: true }));
  symlinkSync(
    path.join(__dirname, "../../node_modules"),
    path.join(root, "node_modules"),
    "junction",
  );
  const component = "src/components/orders";

  const sources = {
    [`${component}/acl.ts`]:
      'export default ({ acl: { role, grants: { orders }, limits: { priceChange } } }) => role === "admin" && orders.includes("read") && priceChange > 0;',
    [`${component}/async.ts`]:
      "export default async ({ acl: { allowed } }) => allowed; export const inspect = ({ acl: { allowed } }) => async () => allowed;",
    [`${component}/error.tsx`]:
      "export default ({ acl: { allowed } }) => String(allowed);",
    [`${component}/handlers.ts`]:
      "export const inspect = ({ acl: { allowed } }) => Boolean.bind(undefined, allowed);",
    [`${component}/placeholder.tsx`]:
      "export default ({ acl: { allowed } }) => String(allowed);",
    [`${component}/props.ts`]:
      "export default ({ acl: { allowed } }) => ({ label: String(allowed) });",
    [`${component}/render.tsx`]:
      "export default ({ acl: { allowed }, label }) => allowed ? label : null;",
    [`${component}/state.ts`]:
      'export default ({ acl: { allowed } }) => ({ [allowed ? "allowed" : "refused"]: {} });',
    "runtime.d.ts": `export * from ${JSON.stringify(path.join(__dirname, "../runtime/types.ts"))};`,
    "src/services/auth/index.ts":
      'export const permissions = () => async () => ({ role: "admin" as const, grants: { orders: ["read"] as const }, limits: { priceChange: 20 } });',
    "tsconfig.json": JSON.stringify({
      compilerOptions: {
        allowImportingTsExtensions: true,
        jsx: "preserve",
        lib: ["ES2023", "DOM"],
        module: "esnext",
        moduleResolution: "bundler",
        noEmit: true,
        paths: { framework: ["./runtime.d.ts"] },
        plugins: [{ name: "framework-typescript-plugin", root: "src" }],
        strict: true,
        target: "ES2023",
        types: [],
      },
      include: ["src"],
    }),
  };

  Object.entries(sources).forEach(writeAddress.bind(undefined, root));

  const valid = spawnSync(
    process.execPath,
    [path.join(__dirname, "check.cjs"), "-p", root],
    { encoding: "utf8" },
  );

  assert.equal(valid.status, 0, valid.stdout + valid.stderr);
  writeAddress(root, [
    `${component}/acl.ts`,
    'export default ({ acl: { allowed, grants: { orders } } }) => allowed || orders.includes("write");',
  ]);
  writeAddress(root, [
    `${component}/render.tsx`,
    "export default ({ acl: { role, allowed } }) => role || allowed.toUpperCase();",
  ]);

  const invalid = spawnSync(
    process.execPath,
    [path.join(__dirname, "check.cjs"), "-p", root],
    { encoding: "utf8" },
  );

  assert.equal(invalid.status, 1, invalid.stdout + invalid.stderr);
  assert.match(invalid.stderr, /Property 'allowed' does not exist/);
  assert.match(invalid.stderr, /Property 'role' does not exist/);
  assert.match(
    invalid.stderr,
    /Property 'toUpperCase' does not exist on type 'boolean'/,
  );
  assert.match(invalid.stderr, /'"write"'.*not assignable/);
  writeAddress(root, [
    `${component}/acl.ts`,
    "export default ({ acl: { role } }) => role;",
  ]);

  const nonboolean = spawnSync(
    process.execPath,
    [path.join(__dirname, "check.cjs"), "-p", root],
    { encoding: "utf8" },
  );

  assert.equal(nonboolean.status, 1, nonboolean.stdout + nonboolean.stderr);
  assert.match(
    nonboolean.stderr,
    /Type 'string' is not assignable to type 'boolean'/,
  );
};

module.exports.verifyAccessTypes = verifyAccessTypes;

test(
  "ACL rules receive the snapshot and every layer receives a boolean decision",
  verifyAccessTypes,
);

const verifyForms = (context) => {
  const cwd = mkdtempSync(path.join(tmpdir(), "framework-form-types-"));
  const component = path.join(cwd, "src/components/session");
  context.after(rmSync.bind(undefined, cwd, { force: true, recursive: true }));
  mkdirSync(path.join(component, "forms/sign-in"), { recursive: true });
  symlinkSync(
    path.resolve("node_modules"),
    path.join(cwd, "node_modules"),
    "dir",
  );
  writeFileSync(
    path.join(cwd, "runtime.d.ts"),
    `export * from ${JSON.stringify(path.resolve("framework/runtime/index.ts"))};`,
  );
  writeFileSync(
    path.join(cwd, "tsconfig.json"),
    JSON.stringify({
      compilerOptions: {
        allowImportingTsExtensions: true,
        jsx: "react-jsx",
        lib: ["ES2023", "DOM"],
        module: "esnext",
        moduleResolution: "bundler",
        noEmit: true,
        noUncheckedIndexedAccess: true,
        paths: { framework: ["./runtime.d.ts"] },
        plugins: [{ name: "framework-typescript-plugin", root: "src" }],
        strict: true,
        target: "ES2023",
        types: [],
      },
      include: ["src"],
    }),
  );
  writeFileSync(
    path.join(component, "forms/sign-in/index.ts"),
    'export default { age: "", username: "" };',
  );
  writeFileSync(
    path.join(component, "forms/sign-in/schema.ts"),
    'import { Schema } from "effect"; export default Schema.Struct({ age: Schema.NumberFromString, alias: Schema.optionalKey(Schema.String), username: Schema.NonEmptyString });',
  );
  writeFileSync(
    path.join(component, "render.tsx"),
    'import { FieldError } from "framework"; export default ({ failed: { submit: problem }, forms: { signIn: { fields: { username } } } }) => <><input field={username} /><FieldError field={username}>{{ default: "Required", missing: "Enter your username." }}</FieldError><output>{problem?.message}</output></>;',
  );
  writeFileSync(
    path.join(component, "forms/sign-in/options.ts"),
    'export default { mode: "onTouched" };',
  );
  mkdirSync(path.join(component, "helpers"), { recursive: true });
  writeFileSync(
    path.join(component, "helpers/accept.ts"),
    "export const accept = ({ age }: { age: number; username: string }) => age;",
  );
  writeFileSync(
    path.join(component, "handlers.ts"),
    'import { accept } from "./helpers/accept"; export const submit = ({ forms: { signIn: { submit } } }) => submit(accept);',
  );

  const valid = spawnSync(
    process.execPath,
    [path.join(__dirname, "check.cjs"), "-p", cwd],
    { encoding: "utf8" },
  );

  assert.equal(valid.status, 0, valid.stderr);
  writeFileSync(
    path.join(component, "render.tsx"),
    'import { FieldError } from "framework"; export default ({ forms: { signIn: { fields: { username } } } }) => <FieldError field={username}>{{ missing: "Required" }}</FieldError>;',
  );

  const missingDefault = spawnSync(
    process.execPath,
    [path.join(__dirname, "check.cjs"), "-p", cwd],
    { encoding: "utf8" },
  );

  assert.equal(missingDefault.status, 1, missingDefault.stderr);
  assert.match(missingDefault.stderr, /default/);
  writeFileSync(
    path.join(component, "render.tsx"),
    "export default ({ forms: { signIn: { fields: { username } } } }) => <input field={username} />;",
  );
  writeFileSync(
    path.join(component, "forms/sign-in/options.ts"),
    'export default { mode: "invalid", defaultValues: {} };',
  );

  const invalidOptions = spawnSync(
    process.execPath,
    [path.join(__dirname, "check.cjs"), "-p", cwd],
    { encoding: "utf8" },
  );

  assert.equal(invalidOptions.status, 1, invalidOptions.stderr);
  assert.match(invalidOptions.stderr, /invalid/);
  writeFileSync(
    path.join(component, "forms/sign-in/options.ts"),
    "export default { defaultValues: {} };",
  );

  const ownedOptions = spawnSync(
    process.execPath,
    [path.join(__dirname, "check.cjs"), "-p", cwd],
    { encoding: "utf8" },
  );

  assert.equal(ownedOptions.status, 1, ownedOptions.stderr);
  assert.match(ownedOptions.stderr, /defaultValues/);
  writeFileSync(
    path.join(component, "forms/sign-in/options.ts"),
    'export default { mode: "onTouched" };',
  );
  writeFileSync(
    path.join(component, "render.tsx"),
    "export default ({ forms: { signIn: { fields } } }) => <output>{fields.alias.name}</output>;",
  );

  const absent = spawnSync(
    process.execPath,
    [path.join(__dirname, "check.cjs"), "-p", cwd],
    { encoding: "utf8" },
  );

  assert.equal(absent.status, 1, absent.stderr);
  assert.match(absent.stderr, /Property 'alias' does not exist/);
  writeFileSync(
    path.join(component, "render.tsx"),
    "export default ({ forms: { signIn: { fields: { missing } } } }) => <input field={missing} />;",
  );
  writeFileSync(
    path.join(component, "helpers/accept.ts"),
    "export const accept = ({ age }: { age: string; username: string }) => age;",
  );

  const invalid = spawnSync(
    process.execPath,
    [path.join(__dirname, "check.cjs"), "-p", cwd],
    { encoding: "utf8" },
  );

  assert.equal(invalid.status, 1, invalid.stderr);
  assert.match(invalid.stderr, /Property 'missing' does not exist/);
  assert.match(invalid.stderr, /number.*string/s);
};

module.exports.verifyForms = verifyForms;

test(
  "form fields and submit callbacks follow the schema input and output types",
  verifyForms,
);

const typescript = require("typescript");

const diagnostics = require("#framework/shared/diagnostics.cjs");

const createDiagnosticFixture = (
  context,
  code,
  relative = "components/probe/render.tsx",
) => {
  const directory = realpathSync(
    mkdtempSync(path.join(tmpdir(), "framework-diagnostics-")),
  );

  const root = path.join(directory, "src");
  const file = path.join(root, relative);
  context.after(
    rmSync.bind(undefined, directory, { force: true, recursive: true }),
  );
  symlinkSync(
    path.resolve("node_modules"),
    path.join(directory, "node_modules"),
    "dir",
  );
  writeDiagnosticFile(root, [
    "components/probe/render.tsx",
    "export default () => null;",
  ]);
  writeDiagnosticFile(root, [relative, code]);
  writeDiagnosticFile(root, [
    "store/slices/settings/i18n/locale/index.ts",
    'export default () => "en-US";',
  ]);
  writeDiagnosticFile(root, [
    "store/slices/settings/style/skin/index.ts",
    'export default () => "default";',
  ]);
  writeFileSync(
    path.join(directory, "tsconfig.json"),
    JSON.stringify({
      compilerOptions: {
        allowImportingTsExtensions: true,
        jsx: "react-jsx",
        lib: ["ES2023", "DOM"],
        module: "esnext",
        moduleResolution: "bundler",
        noEmit: true,
        paths: {
          "@/*": [path.join(root, "*")],
          framework: [path.resolve("framework/runtime/index.ts")],
        },
        plugins: [{ name: "framework-typescript-plugin", root: "src" }],
        strict: true,
        target: "ES2023",
        types: [],
      },
      include: ["src"],
    }),
  );

  return { code, directory, file, root };
};

const writeDiagnosticFile = (root, [relative, code]) => {
  const file = path.join(root, relative);
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, code);
};

const createDiagnosticEditor = (context, fixture) => {
  const configuration = typescript.readConfigFile(
    path.join(fixture.directory, "tsconfig.json"),
    typescript.sys.readFile.bind(typescript.sys),
  );

  const parsed = typescript.parseJsonConfigFileContent(
    configuration.config,
    typescript.sys,
    fixture.directory,
  );

  const host = {
    ...typescript.sys,
    getCompilationSettings: readValue.bind(undefined, parsed.options),
    getCurrentDirectory: readValue.bind(undefined, fixture.directory),
    getDefaultLibFileName: typescript.getDefaultLibFilePath.bind(typescript),
    getScriptFileNames: readValue.bind(undefined, parsed.fileNames),
    getScriptSnapshot: readSnapshotOf.bind(undefined, fixture),
    getScriptVersion: readValue.bind(undefined, "1"),
    // A language service host asks for case sensitivity through a function. The system object
    // holds a boolean, which a case-sensitive file system (Linux) would call.
    useCaseSensitiveFileNames: readValue.bind(
      undefined,
      typescript.sys.useCaseSensitiveFileNames,
    ),
  };

  const service = typescript.createLanguageService(host);
  context.after(service.dispose.bind(service));

  return require("./index.cjs")({ typescript }).create({
    config: { root: "src" },
    languageService: service,
    languageServiceHost: host,
    project: {
      getProjectName: readValue.bind(
        undefined,
        path.join(fixture.directory, "tsconfig.json"),
      ),
      projectService: { logger: { info: ignoreDiagnosticLog } },
    },
  });
};

const readSnapshotOf = (fixture, file) =>
  file === fixture.file
    ? typescript.ScriptSnapshot.fromString(fixture.code)
    : readSnapshot(file);

const readValue = (value) => value;

const ignoreDiagnosticLog = () => undefined;

const readSnapshot = (file) => {
  const code = typescript.sys.readFile(file);

  return code === undefined
    ? undefined
    : typescript.ScriptSnapshot.fromString(code);
};

const buildDiagnosticFixture = async (fixture) => {
  const { build } = await import("vite");
  const { default: core } = await import("#framework/plugin/core.ts");
  const { default: framework } = await import("#framework/plugin/index.ts");
  const runtime = path.resolve("framework/runtime/index.ts");

  return build({
    build: { rolldownOptions: { input: fixture.file }, write: false },
    configFile: false,
    logLevel: "silent",
    plugins: [
      core({ root: fixture.root, runtime }),
      framework({ cwd: fixture.directory, root: "src", runtime }),
    ],
    root: fixture.directory,
  });
};

const verifyDiagnosticParity = async (context) => {
  for (const entry of [
    [
      "framework/marker-shape",
      "export default ({\n  search\n}) => search;",
      "search",
      "components/probe/async.ts",
    ],
    [
      "framework/marker-shape",
      "export default ({ search: { ...rest } }) => rest;",
      "...rest",
      "components/probe/async/index.ts",
    ],
    [
      "framework/marker-shape",
      'export default ({ search: { ["days"]: days } }) => days;',
      '["days"]',
      "components/probe/render.tsx",
    ],
    [
      "framework/callable-export",
      "export default {};",
      "{}",
      "components/probe/render.tsx",
    ],
    [
      "framework/callable-export",
      "export default 1;",
      "1;",
      "components/probe/async.ts",
    ],
    [
      "framework/callable-export",
      "export default {};",
      "{}",
      "components/probe/state/index.ts",
    ],
    [
      "framework/callable-export",
      "export default true;",
      "true",
      "components/probe/acl.ts",
    ],
    [
      "framework/route-parameter",
      "export default ({ params: {\n  missing: value\n} }) => value;",
      "missing",
      "components/probe/render.tsx",
    ],
    [
      "framework/route-parameter",
      "export default ({ params: { missing } }) => missing;",
      "missing",
      "components/probe/async/index.ts",
    ],
    [
      "framework/callable-export",
      "export default {};",
      "{}",
      "components/probe/helpers/render.tsx",
    ],
    [
      "framework/routes-key",
      "export default ({ session: { settings: { i18n: { locale } } }, routes: {\n  href: address\n} }) => [address, locale];",
      "href",
    ],
    [
      "framework/field-conflict",
      'export default ({ session: { settings: { i18n: { locale } } } }) => (\n  <input field={username} name="manual" />\n);',
      'name="',
    ],
    [
      "framework/field-binding",
      'export default ({ session: { settings: { i18n: { locale } } } }) => (\n  <input field="username" />\n);',
      "field",
    ],
    [
      "framework/field-conflict",
      'export default () => (\n  <input field={username} {...{ name: "manual", onChange: handle }} />\n);',
      "name:",
    ],
    [
      "framework/field-conflict",
      'export default () => (\n  <select {...{ "onChange": handle }} field={username} />\n);',
      '"onChange"',
    ],
    [
      "framework/field-conflict",
      'export default () => (\n  <textarea field={username} {...{ ["onBlur"]: handle }} />\n);',
      '"onBlur"',
    ],
    [
      "framework/field-conflict",
      "export default () => (\n  <input field={username} {...{ ref }} />\n);",
      "ref }",
    ],
    [
      "framework/field-binding",
      "export default () => (\n  <input field={username}\n    field={password} />\n);",
      "field={password}",
    ],
    [
      "framework/service-conflict",
      "export const invoices = () => () => 1;",
      "invoices",
      "services/billing/index.ts",
    ],
    [
      "framework/service-conflict",
      "export const invoices = (): (() => Promise<number>) => Promise.resolve.bind(Promise, 1);",
      "invoices",
      "services/billing/index.ts",
      "components/owner/services/billing/invoices/index.ts",
    ],
  ]) {
    await context.test(
      `${entry[0]} ${entry[3] ?? "render.tsx"}`,
      verifyDiagnosticCase.bind(undefined, entry),
    );
  }
};

const verifyDiagnosticCase = async (
  [rule, code, token, relative, child],
  context,
) => {
  const fixture = createDiagnosticFixture(context, code, relative);

  if (rule === "framework/service-conflict")
    writeDiagnosticFile(fixture.root, [
      child ?? "services/billing/invoices/index.ts",
      "export const list = () => () => 1;",
    ]);

  if (child) {
    writeDiagnosticFile(fixture.root, [
      "components/owner/render.tsx",
      "export default () => null;",
    ]);
    writeDiagnosticFile(fixture.root, [
      "components/owner/async.ts",
      "export default async ({ services: { billing: { invoices } } }) => invoices();",
    ]);
  }

  const editor = createDiagnosticEditor(context, fixture);

  const shown = editor
    .getSemanticDiagnostics(fixture.file)
    .filter(isFrameworkDiagnostic);

  assert.equal(shown.length, 1);
  assert.equal(shown[0].source, rule);

  const source = typescript.createSourceFile(
    fixture.file,
    code,
    typescript.ScriptTarget.Latest,
    true,
  );

  const [issue] = diagnostics.collect(source, fixture.root);
  assert.equal(issue.rule, rule);

  if (rule === "framework/service-conflict") {
    assert.ok(
      issue.explanation.includes(
        path.join(fixture.root, "services/billing/index.ts"),
      ),
    );
    assert.ok(
      issue.explanation.includes(
        path.join(fixture.root, child ?? "services/billing/invoices/index.ts"),
      ),
    );
  }

  assert.equal(issue.start, code.indexOf(token));

  assert.equal(shown[0].start, issue.start);
  assert.equal(shown[0].length, issue.length);
  assert.equal(shown[0].messageText, diagnostics.describe(issue));

  const checked = spawnSync(
    process.execPath,
    [path.join(__dirname, "check.cjs"), "-p", fixture.directory],
    { encoding: "utf8" },
  );

  assert.equal(checked.status, 1, checked.stderr);
  const plain = require("node:util").stripVTControlCharacters(checked.stderr);
  assert.ok(plain.includes(diagnostics.describe(issue)), plain);
  assert.match(
    plain,
    new RegExp(`${path.basename(fixture.file)}:${issue.line}:${issue.column}`),
  );

  await assert.rejects(
    buildDiagnosticFixture(fixture),
    matchesDiagnostic.bind(undefined, issue),
  );
};

module.exports.verifyDiagnosticCase = verifyDiagnosticCase;

const verifyLayerSources = (context) => {
  const filesystem = require("node:fs");

  const exportsOf = require("#framework/shared/exports.cjs");
  const root = path.resolve("/workspace/routes/:outside/src");

  const readers = [
    context.mock.method(filesystem, "readFileSync", failSourceRead),
    context.mock.method(filesystem, "readdirSync", failSourceRead),
  ];

  for (const [relative, code, rule, token] of [
    [
      "components/probe/async.ts",
      "export default ({ acl }) => acl;",
      "framework/marker-shape",
      "acl",
    ],
    [
      "components/probe/state.ts",
      "export default ({ forms: { ...rest } }) => rest;",
      "framework/marker-shape",
      "...rest",
    ],
    [
      "components/probe/handlers/index.ts",
      "export const choose = ({ params }) => params;",
      "framework/marker-shape",
      "params",
    ],
    [
      "components/probe/props.ts",
      "export default ({ search: days = {} }) => days;",
      "framework/marker-shape",
      "search",
    ],
    [
      "components/probe/placeholder.tsx",
      "export default ({ search: { days } = {} }) => days;",
      "framework/marker-shape",
      "search",
    ],
    ["components/probe/acl/index.ts", "", "framework/callable-export", ""],
    [
      "components/probe/state.ts",
      'import type { Chart } from "./helpers"; export default function chart() {}',
      "framework/callable-export",
      "export default",
    ],
    [
      "components/probe/render.tsx",
      "const render = () => null; export default render;",
      "framework/callable-export",
      "render;",
    ],
    [
      "components/probe/error.tsx",
      "export default ({ params: { outside } }) => outside;",
      "framework/route-parameter",
      "outside",
    ],
    [
      "components/app/routes/:tenant/routes/:name/components/child/async/index.ts",
      "export default ({ params: { tenant, 'name': person = 'guest' }, search: { days: period = '7' } } = {}) => [tenant, person, period];",
    ],
    [
      "components/app/routes/:tenant/render/index.tsx",
      "export default ({ params: { tenant, later } }) => [tenant, later];",
      "framework/route-parameter",
      "later",
    ],
    [
      "components/app/components/:ordinary/render.tsx",
      "export default ({ params: { ordinary } }) => ordinary;",
      "framework/route-parameter",
      "ordinary",
    ],
    [
      "components/probe/render.tsx",
      "export default ({ params: {}, search: { 'days': period = '7' } }) => period;",
    ],
    [
      "components/probe/state.ts",
      "globalThis.observed = true; export type Metadata = string;",
    ],
    ["components/probe/async.ts", "export const save = () => () => null;"],
    [
      "components/probe/async.ts",
      "export default {}; export const save = () => () => null;",
      "framework/callable-export",
      "{}",
    ],
    [
      "components/probe/render.tsx",
      "export const value = 1;",
      "framework/callable-export",
      "export const",
    ],
    [
      "components/app/routes/helpers/render.tsx",
      "export default {};",
      "framework/callable-export",
      "{}",
    ],
    [
      "components/probe/helpers/render.tsx",
      "export default {};",
      "framework/callable-export",
      "{}",
    ],
    ["services/probe/render.tsx", "export default {};"],
    ["components/probe/render.test.tsx", "export default {};"],
    ["../components/probe/render.tsx", "export default {};"],
  ]) {
    const source = diagnostics.parse(code, path.join(root, relative));
    const issues = [];
    diagnostics.checkLayers(
      source,
      root,
      exportsOf.locate(root, source.fileName),
      issues,
    );
    assert.equal(issues.length, rule ? 1 : 0, relative + code);

    if (rule) {
      assert.equal(issues[0].rule, rule);
      assert.equal(issues[0].start, code.indexOf(token));
    }
  }

  for (const reader of readers) {
    assert.equal(reader.mock.callCount(), 0);
    reader.mock.restore();
  }
};

const failSourceRead = () => {
  throw new Error("A layer source rule must read only its file and path");
};

module.exports.failSourceRead = failSourceRead;

module.exports.verifyLayerSources = verifyLayerSources;

test("layer source rules inspect only the file and path", verifyLayerSources);

const verifyOptionalLayers = async (context) => {
  const fixture = createDiagnosticFixture(
    context,
    "export default () => null;",
  );

  for (const [file, code] of [
    ["components/probe/async.ts", "export const save = () => () => null;"],
    ["components/probe/state.ts", "export const inspect = () => true;"],
  ]) {
    writeDiagnosticFile(fixture.root, [file, code]);
    assert.deepEqual(
      diagnostics.read(path.join(fixture.root, file), code, fixture.root),
      [],
    );
  }

  const editor = createDiagnosticEditor(context, fixture);
  assert.deepEqual(editor.getSemanticDiagnostics(fixture.file), []);

  const checked = spawnSync(
    process.execPath,
    [path.join(__dirname, "check.cjs"), "-p", fixture.directory],
    { encoding: "utf8" },
  );

  assert.equal(checked.status, 0, checked.stderr);
  await buildDiagnosticFixture(fixture);
};

module.exports.verifyOptionalLayers = verifyOptionalLayers;

test(
  "optional read and statechart exports preserve named operations and module effects",
  verifyOptionalLayers,
);

const isFrameworkDiagnostic = (diagnostic) =>
  diagnostic.source?.startsWith("framework/");

const verifyConsumerHookParity = async (context) => {
  for (const [relative, code, tokens, repair] of [
    [
      "components/probe/render.tsx",
      'import { useNavigation } from "react-router";\nexport default () => useNavigation().state;',
      ["useNavigation().state"],
      "Read routes.navigation in the layer's parameter.",
    ],
    [
      "components/probe/helpers/navigation.ts",
      "export const useNavigating = () => false;\nexport const read = () => useNavigating();",
      ["useNavigating =", "useNavigating()"],
      "A layer or a marker of the framework must give this value. Read it in the layer's parameter, or ask for the missing layer.",
    ],
    [
      "components/probe/render.tsx",
      'import * as React from "react";\nexport default () => React.useState(false)[0];',
      ["useState(false)"],
      "A layer or a marker of the framework must give this value. Read it in the layer's parameter, or ask for the missing layer.",
    ],
  ]) {
    const fixture = createDiagnosticFixture(context, code, relative);

    const issues = diagnostics.collect(
      typescript.createSourceFile(
        fixture.file,
        code,
        typescript.ScriptTarget.Latest,
        true,
      ),
      fixture.root,
    );

    assert.equal(issues.length, tokens.length);

    const shown = createDiagnosticEditor(context, fixture)
      .getSemanticDiagnostics(fixture.file)
      .filter(isFrameworkDiagnostic);

    assert.equal(shown.length, issues.length);

    for (const [index, issue] of issues.entries()) {
      assert.equal(issue.rule, "framework/consumer-hook");
      assert.equal(issue.repair, repair);
      assert.equal(issue.start, code.indexOf(tokens[index]));
      assert.equal(shown[index].start, issue.start);
      assert.equal(shown[index].length, issue.length);
      assert.equal(shown[index].source, issue.rule);
      assert.equal(shown[index].messageText, diagnostics.describe(issue));
    }

    const checked = spawnSync(
      process.execPath,
      [path.join(__dirname, "check.cjs"), "-p", fixture.directory],
      { encoding: "utf8" },
    );

    assert.equal(checked.status, 1, checked.stderr);
    const plain = require("node:util").stripVTControlCharacters(checked.stderr);

    for (const issue of issues) {
      assert.ok(plain.includes(diagnostics.describe(issue)), plain);
      assert.ok(
        plain.includes(
          `${path.basename(fixture.file)}:${issue.line}:${issue.column}`,
        ),
        plain,
      );
    }

    await assert.rejects(
      buildDiagnosticFixture(fixture),
      matchesDiagnostic.bind(undefined, issues[0]),
    );
  }
};

module.exports.verifyConsumerHookParity = verifyConsumerHookParity;

const verifyConsumerHookScope = () => {
  const root = path.resolve("src");

  for (const [code, count, route] of [
    ['import { useNavigation as read } from "react-router"; read();', 1, true],
    [
      'import * as Router from "react-router"; Router["useNavigation"]();',
      1,
      true,
    ],
    ['import { useNavigation } from "other"; useNavigation();', 1, false],
    ['import { useHref } from "react-router"; useHref("/");', 1, false],
    ['import { useState as state } from "react"; state(false);', 1, false],
    ['import { read as useValue } from "other"; useValue();', 0, false],
    ["export function use() { return 1; } use();", 0, false],
    ["export const useX = () => 1; useX();", 2, false],
    ["export const read = function useValue() { return 1; };", 1, false],
    ["export const useValue = (() => 1); (useValue)();", 2, false],
    [
      "export const hooks = { useValue() { return 1; } }; hooks.useValue();",
      2,
      false,
    ],
    ["export const hooks = { useValue: () => 1 }; hooks.useValue();", 2, false],
    ["export class Hooks { useValue = () => 1; }", 1, false],
    ["export const useValue = 1; usevalue(); useful(); use1();", 0, false],
  ]) {
    const found = diagnostics.read(
      path.join(root, "components/probe/helpers/hooks.ts"),
      code,
      root,
    );

    assert.equal(found.length, count, code);

    for (const issue of found) {
      assert.equal(issue.source, "framework/consumer-hook");
      assert.equal(issue.messageText.includes("routes.navigation"), route);
    }
  }

  for (const relative of [
    "components/probe/render.test.tsx",
    "components/probe/render.spec.tsx",
    "components/probe/render.stories.tsx",
    "components/probe/__tests__/render.tsx",
    "components/probe/__stories__/render.tsx",
    "../framework/runtime/render.tsx",
  ])
    assert.deepEqual(
      diagnostics.read(
        path.join(root, relative),
        "export const useValue = () => useState(false);",
        root,
      ),
      [],
      relative,
    );

  const nested = path.join(root, "../tests/fixture/src");

  assert.equal(
    diagnostics.read(
      path.join(nested, "read.ts"),
      "export const useValue = () => 1;",
      nested,
    ).length,
    1,
    "an ancestor directory does not exempt production source",
  );

  const [route] = diagnostics.read(
    path.join(root, "components/probe/render.tsx"),
    "export default ({ routes: { href } }) => href;",
    root,
  );

  assert.match(route.messageText, /Ask for a framework layer or marker/);

  for (const file of typescript.sys.readDirectory(root, [
    ".ts",
    ".tsx",
    ".js",
    ".jsx",
    ".mts",
    ".cts",
    ".mjs",
    ".cjs",
  ]))
    assert.deepEqual(
      diagnostics.read(file, typescript.sys.readFile(file), root),
      [],
      file,
    );
};

module.exports.verifyConsumerHookScope = verifyConsumerHookScope;

test(
  "consumer hooks have the same rule, repair and positions in build, check and editor",
  verifyConsumerHookParity,
);

test(
  "consumer hooks include aliases and definitions, exclude tests and stories, and leave the current src clean",
  verifyConsumerHookScope,
);

const verifyConsumerHookBindings = async (context) => {
  for (const [label, code, tokens, files = []] of [
    [
      "local assignment",
      'import { useState as state } from "react"; const run = state; export const read = () => run(false);',
      ["run(false)"],
    ],
    [
      "bound hook alias",
      'import { useState } from "react"; const read = useState; export const run = () => read.bind(null)(0);',
      ["read.bind(null)"],
    ],
    [
      "conditional hook alias",
      'import { useState } from "react"; const read = useState; export const run = (ready: boolean) => (ready ? read : read)(0);',
      ["ready ? read : read"],
    ],
    [
      "ordinary bound and conditional functions",
      "const read = (value: number) => value; export const run = (ready: boolean) => [read.bind(null)(0), (ready ? read : read)(0)];",
      [],
    ],
    [
      "React use assignment",
      'import { use as read } from "react"; const value = read; export const run = () => value(Promise.resolve("ready"));',
      ["value(Promise"],
    ],
    [
      "require destructuring",
      'const { useState: state } = require("react"); export const read = () => state(false);',
      ["state(false)"],
    ],
    [
      "local require re-export",
      'const { read } = require("./helpers"); export const run = () => read(0);',
      ["read(0)"],
      [
        [
          "components/probe/helpers.ts",
          'export { useState as read } from "react";',
        ],
      ],
    ],
    [
      "dynamic destructuring",
      'export const read = async () => { const { useState: state } = await import("react"); return state(false); };',
      ["state(false)"],
    ],
    [
      "namespace assignment",
      'import * as React from "react"; const library = React; const state = library["useState"]; export const read = () => state(false);',
      ["state(false)"],
    ],
    [
      "require namespace",
      'const library = require("react"); const { useState: state } = library; export const read = () => state(false);',
      ["state(false)"],
    ],
    [
      "dynamic namespace",
      'export const read = async () => { const library = await import("react"); return library.useState(false); };',
      ["useState(false)"],
    ],
    [
      "callback",
      'import { useState } from "react"; export const forward = (step: typeof useState<boolean>) => step(false); export const read = () => forward(useState);',
      ["useState);"],
    ],
    [
      "callback alias",
      'import { useState as state } from "react"; const run = state; export const read = () => [false].map(run);',
      ["run);"],
    ],
    [
      "shadowed parameter",
      'import { useState as state } from "react"; export const read = (state: () => string) => state();',
      [],
    ],
    [
      "shadowed namespace",
      'import * as React from "react"; export const read = (React: { useState(): string }) => React.useState();',
      [],
    ],
    [
      "shadowed block",
      'import { useState as state } from "react"; { const state = () => false; state(); }',
      [],
    ],
    [
      "ordinary use method",
      "export const read = (input: { use(): string }) => input.use();",
      [],
    ],
    [
      "React default namespace",
      'import React from "react"; const value = React.use; export const read = () => value(Promise.resolve("ready"));',
      ["value(Promise"],
    ],
    [
      "React default re-export",
      'import React from "./helpers"; export const read = () => React.useState(false);',
      ["useState(false)"],
      [["components/probe/helpers.ts", 'export { default } from "react";']],
    ],
    [
      "ordinary default object",
      'import input from "./helpers"; export const read = () => input.use();',
      [],
      [
        [
          "components/probe/helpers.ts",
          'export { use } from "react"; const read = () => "ready"; export default { use: read };',
        ],
      ],
    ],
    [
      "ordinary imported use",
      'import { use as read } from "other"; export const run = () => read();',
      [],
    ],
    [
      "ordinary hook spelling",
      'import { read as useValue } from "other"; export const run = () => useValue();',
      [],
    ],
    [
      "shadowed require",
      'export const read = (require: (name: string) => { use(): string }) => require("react").use();',
      [],
    ],
    [
      "unresolved call",
      "export const read = (input: { useValue(): string }) => input.useValue();",
      [],
    ],
    [
      "package hook",
      'import { useQuery as query } from "@tanstack/react-query"; const run = query; export const read = () => run({});',
      ["run({})"],
    ],
    [
      "renamed re-export",
      'import { state } from "./helpers"; export const read = () => state(false);',
      ["state(false)"],
      [
        [
          "components/probe/helpers.ts",
          'export { useState as state } from "react";',
        ],
      ],
    ],
    [
      "re-export outside src",
      'import { state } from "../../../shared"; export const read = () => state(false);',
      ["state(false)"],
      [["../shared.ts", 'export { useState as state } from "react";']],
    ],
    [
      "namespace re-export",
      'import { hooks } from "./helpers"; const run = hooks.useState; export const read = () => run(false);',
      ["run(false)"],
      [["components/probe/helpers.ts", 'export * as hooks from "react";']],
    ],
    [
      "path alias re-export",
      'import { state } from "@/components/probe/helpers"; export const read = () => state(false);',
      ["state(false)"],
      [
        [
          "components/probe/helpers.ts",
          'export { useState as state } from "react";',
        ],
      ],
    ],
    [
      "star re-export",
      'import { useState as state } from "./helpers"; export const read = () => state(false);',
      ["state(false)"],
      [["components/probe/helpers.ts", 'export * from "react";']],
    ],
    [
      "assignment re-export",
      'import run from "./helpers"; export const read = () => run(false);',
      ["run(false)"],
      [
        [
          "components/probe/helpers.ts",
          'import { useState as state } from "react"; const run = state; export default run;',
        ],
      ],
    ],
    [
      "consumer hook alias",
      'import { run } from "./helpers"; export const read = () => run();',
      ["run()"],
      [
        [
          "components/probe/helpers.ts",
          "export const useValue = () => false; export { useValue as run };",
        ],
      ],
    ],
    [
      "ordinary re-export",
      'import { useValue } from "./helpers"; export const read = () => useValue();',
      [],
      [
        [
          "components/probe/helpers.ts",
          'export { read as useValue } from "other";',
        ],
      ],
    ],
    [
      "circular assignments",
      "const first = second; const second = first; export const read = () => first();",
      [],
    ],
    [
      "circular re-exports",
      'import { read } from "./helpers"; export const run = () => read();',
      [],
      [
        ["components/probe/helpers.ts", 'export { read } from "./cycle";'],
        ["components/probe/cycle.ts", 'export { read } from "./helpers";'],
      ],
    ],
  ]) {
    await context.test(
      label,
      verifyConsumerHookBinding.bind(undefined, code, tokens, files),
    );
  }
};

const verifyConsumerHookBinding = (code, tokens, files, context) => {
  const fixture = createDiagnosticFixture(
    context,
    code,
    "components/probe/read.ts",
  );

  for (const entry of files) writeDiagnosticFile(fixture.root, entry);
  const found = diagnostics.read(fixture.file, code, fixture.root);
  assert.deepEqual(
    found.map(readDiagnosticStart),
    tokens.map(findDiagnosticStart.bind(undefined, code)),
  );

  for (const issue of found)
    assert.equal(issue.source, "framework/consumer-hook");
};

const readDiagnosticStart = (issue) => issue.start;

const findDiagnosticStart = (code, token) => code.indexOf(token);

const verifyConsumerHookBoundaries = (context) => {
  for (const relative of [
    "helper.test.ts",
    "helper.spec.ts",
    "helper.story.ts",
    "helper.stories.ts",
    "tests/helper.ts",
    "stories/helper.ts",
    "__tests__/helper.ts",
    "__stories__/helper.ts",
  ]) {
    for (const code of [
      `import { read } from "./${relative}"; export const run = () => read();`,
      `export { read } from "./${relative}";`,
      `import type { read } from "./${relative}";`,
      `export const run = () => import("./${relative}");`,
      `export const run = () => require("./${relative}");`,
    ]) {
      const fixture = createDiagnosticFixture(
        context,
        code,
        "components/probe/read.ts",
      );

      writeDiagnosticFile(fixture.root, [
        `components/probe/${relative}`,
        'import { useState } from "react"; export const read = () => useState(false);',
      ]);
      const found = diagnostics.read(fixture.file, code, fixture.root);
      assert.equal(found.length, 1, code);
      assert.equal(found[0].source, "framework/consumer-hook");
      assert.equal(found[0].start, code.indexOf(`"./${relative}"`));
      assert.match(found[0].messageText, /test or story module/);
      assert.deepEqual(
        diagnostics.read(
          path.join(fixture.root, `components/probe/${relative}`),
          'import { useState } from "react"; export const read = () => useState(false);',
          fixture.root,
        ),
        [],
      );
    }
  }
};

const verifyConsumerHookBindingParity = async (context) => {
  for (const [code, files, blocked] of [
    [
      'import { useNavigation as navigation } from "react-router"; const read = navigation; export default () => read().state;',
      [],
      true,
    ],
    [
      'import { state } from "./helpers"; export default () => state(false)[0];',
      [
        [
          "components/probe/helpers.ts",
          'export { useState as state } from "react";',
        ],
      ],
      true,
    ],
    [
      'import { read } from "./helper.stories"; export default () => read();',
      [
        [
          "components/probe/helper.stories.ts",
          'import { useState } from "react"; export const read = () => useState(false)[0];',
        ],
      ],
      true,
    ],
    [
      'import { useState as state } from "react"; export const read = (state: () => string) => state(); export default () => null;',
      [],
      false,
    ],
    [
      "export const read = (input: { use(): string }) => input.use(); export default () => null;",
      [],
      false,
    ],
  ]) {
    const fixture = createDiagnosticFixture(context, code);

    for (const entry of files) writeDiagnosticFile(fixture.root, entry);
    const found = diagnostics.read(fixture.file, code, fixture.root);

    const shown = createDiagnosticEditor(context, fixture)
      .getSemanticDiagnostics(fixture.file)
      .filter(isFrameworkDiagnostic);

    assert.equal(found.length, Number(blocked), code);
    assert.deepEqual(
      shown.map(readDiagnosticStart),
      found.map(readDiagnosticStart),
    );

    const checked = spawnSync(
      process.execPath,
      [path.join(__dirname, "check.cjs"), "-p", fixture.directory],
      { encoding: "utf8" },
    );

    assert.equal(checked.status, Number(blocked), checked.stderr);
    assert.equal(
      checked.stderr.includes("[framework/consumer-hook]"),
      blocked,
      checked.stderr,
    );

    if (blocked) {
      assert.ok(checked.stderr.includes(found[0].messageText), checked.stderr);
      await assert.rejects(
        buildDiagnosticFixture(fixture),
        /framework\/consumer-hook/,
      );
    } else await buildDiagnosticFixture(fixture);
  }
};

module.exports.findDiagnosticStart = findDiagnosticStart;

module.exports.readDiagnosticStart = readDiagnosticStart;

module.exports.verifyConsumerHookBinding = verifyConsumerHookBinding;

module.exports.verifyConsumerHookBindings = verifyConsumerHookBindings;

module.exports.verifyConsumerHookBoundaries = verifyConsumerHookBoundaries;

module.exports.verifyConsumerHookBindingParity =
  verifyConsumerHookBindingParity;

test(
  "consumer hooks follow value bindings and preserve lexical shadowing",
  verifyConsumerHookBindings,
);

test(
  "consumer hooks reject production imports of isolated tests and stories",
  verifyConsumerHookBoundaries,
);

test(
  "consumer hooks preserve binding and boundary parity in build, check and editor",
  verifyConsumerHookBindingParity,
);

const matchesDiagnostic = (issue, error) => {
  assert.ok(error.message.includes(diagnostics.describe(issue)), error.message);
  // Vite retains the plugin error in its cause when the bundler wraps a transform failure.
  const detail = error.errors?.[0] ?? error;
  assert.equal(detail?.id?.split("?")[0], issue.file);
  assert.equal(detail?.loc?.line, issue.line);
  assert.equal(detail?.loc?.column, issue.column - 1);

  return true;
};

const verifyValidRouteKey = async (context) => {
  const fixture = createDiagnosticFixture(
    context,
    "export default ({ routes: { navigate } }) => navigate;",
  );

  const editor = createDiagnosticEditor(context, fixture);

  assert.deepEqual(editor.getSemanticDiagnostics(fixture.file), []);

  const checked = spawnSync(
    process.execPath,
    [path.join(__dirname, "check.cjs"), "-p", fixture.directory],
    { encoding: "utf8" },
  );

  assert.equal(checked.status, 0, checked.stderr);
  await buildDiagnosticFixture(fixture);
};

module.exports.buildDiagnosticFixture = buildDiagnosticFixture;

module.exports.createDiagnosticEditor = createDiagnosticEditor;

module.exports.createDiagnosticFixture = createDiagnosticFixture;

module.exports.ignoreDiagnosticLog = ignoreDiagnosticLog;

module.exports.isFrameworkDiagnostic = isFrameworkDiagnostic;

module.exports.matchesDiagnostic = matchesDiagnostic;

module.exports.readSnapshot = readSnapshot;

module.exports.readValue = readValue;

module.exports.verifyDiagnosticParity = verifyDiagnosticParity;

module.exports.verifyValidRouteKey = verifyValidRouteKey;

module.exports.writeDiagnosticFile = writeDiagnosticFile;

test(
  "framework rules have the same names and source locations in build, check and editor",
  verifyDiagnosticParity,
);

test("navigate passes the build, check and editor", verifyValidRouteKey);

const verifyLocalDiagnostics = () => {
  const filesystem = require("node:fs");
  const { mock } = require("node:test");

  const files = typescript.sys
    .readDirectory(path.resolve("src"), [".tsx"], [], ["**/render.tsx"])
    .map(readRender);

  const largest = files.toSorted(compareSize)[0];
  const tracker = mock.method(filesystem, "readdirSync", failDiagnosticScan);
  const started = performance.now();

  const found = diagnostics.read(
    largest.file,
    largest.text,
    path.resolve("src"),
  );

  const elapsed = performance.now() - started;
  tracker.mock.restore();
  assert.deepEqual(found, []);
  assert.equal(tracker.mock.callCount(), 0);
  process.stdout.write(
    `Framework diagnostics: ${largest.file}, ${Buffer.byteLength(largest.text)} bytes, one call ${elapsed.toFixed(3)} ms\n`,
  );
};

const readRender = (file) => ({ file, text: typescript.sys.readFile(file) });

const compareSize = (first, second) =>
  Buffer.byteLength(second.text) - Buffer.byteLength(first.text);

const failDiagnosticScan = () => {
  throw new Error("A file diagnostic must not scan directories");
};

module.exports.compareSize = compareSize;

module.exports.failDiagnosticScan = failDiagnosticScan;

module.exports.readRender = readRender;

module.exports.verifyLocalDiagnostics = verifyLocalDiagnostics;

test(
  "framework editor diagnostics visit only the requested file, including the largest render",
  verifyLocalDiagnostics,
);

const verifyUnsavedDiagnostic = (context) => {
  const fixture = createDiagnosticFixture(
    context,
    "export default ({ routes: { navigate } }) => navigate;",
  );

  const editor = createDiagnosticEditor(context, fixture);

  assert.deepEqual(editor.getSemanticDiagnostics(fixture.file), []);
  fixture.code = "export default ({ routes: { href: address } }) => address;";

  const [shown] = editor
    .getSemanticDiagnostics(fixture.file)
    .filter(isFrameworkDiagnostic);

  assert.equal(shown.source, "framework/routes-key");
  assert.equal(shown.start, fixture.code.indexOf("href"));
};

module.exports.readSnapshotOf = readSnapshotOf;

module.exports.verifyUnsavedDiagnostic = verifyUnsavedDiagnostic;

test(
  "the editor reports an unsaved route key from its current source snapshot",
  verifyUnsavedDiagnostic,
);

const verifyDiagnosticScope = () => {
  const root = path.resolve("src");

  for (const relative of [
    "services/components/probe/render.tsx",
    "components/probe/helpers/services/group/named/index.ts",
  ]) {
    const source = typescript.createSourceFile(
      path.join(root, relative),
      "export default ({ routes: { href } }) => href;",
      typescript.ScriptTarget.Latest,
      true,
    );

    assert.deepEqual(diagnostics.collect(source, root), []);
  }

  const file = path.join(root, "components/probe/render.tsx");
  const invalid = String.raw`export default ({ "rout\u0065s": { href } }) => href;`;

  const [issue] = diagnostics.collect(
    typescript.createSourceFile(
      file,
      invalid,
      typescript.ScriptTarget.Latest,
      true,
    ),
    root,
  );

  assert.equal(issue.rule, "framework/routes-key");
  assert.equal(issue.start, invalid.indexOf("href"));
  assert.deepEqual(
    diagnostics.read(
      file,
      String.raw`export default ({ routes: { "navig\u0061te": go } }) => go;`,
      root,
    ),
    [],
  );
};

module.exports.verifyDiagnosticScope = verifyDiagnosticScope;

test(
  "component and service names inside other trees do not create framework diagnostics",
  verifyDiagnosticScope,
);

const verifyNestedServiceTypes = (context) => {
  for (const parent of [false, true]) {
    const fixture = createDiagnosticFixture(
      context,
      "export default async ({ services: { billing: { invoices: { list } } } }) => list();",
      "components/probe/async.ts",
    );

    writeDiagnosticFile(fixture.root, [
      "services/billing/invoices/index.ts",
      "export const list = () => () => Promise.resolve([1]);",
    ]);
    writeDiagnosticFile(fixture.root, [
      "services/report/index.ts",
      "export const read = ({ services: { billing: { invoices: { list } } } }) => () => list();",
    ]);
    writeDiagnosticFile(fixture.root, [
      "components/probe/props.ts",
      `import type { ServiceTree } from "framework";
export const checked: "missing" extends keyof ServiceTree<["billing.invoices", typeof import("../../services/billing/invoices/index")]>["billing"] ? false : true = true;
export default () => ({});`,
    ]);

    if (parent)
      writeDiagnosticFile(fixture.root, [
        "services/billing/index.ts",
        "export const total = () => () => 3;",
      ]);
    const editor = createDiagnosticEditor(context, fixture);

    assert.equal(editor.getSemanticDiagnostics(fixture.file).length, 0);
    assert.equal(
      editor.getSemanticDiagnostics(
        path.join(fixture.root, "services/report/index.ts"),
      ).length,
      0,
    );

    const valid = spawnSync(
      process.execPath,
      [path.join(__dirname, "check.cjs"), "-p", fixture.directory],
      { encoding: "utf8" },
    );

    assert.equal(valid.status, 0, valid.stderr);

    const missing = path.join(fixture.root, "components/probe/async.ts");

    const invalid =
      "export default async ({ services: { billing: { missing } } }) => missing();";

    writeFileSync(missing, invalid);

    const rejected = createDiagnosticEditor(context, {
      ...fixture,
      code: invalid,
    });

    const shown = rejected.getSemanticDiagnostics(missing);
    assert.equal(shown.length, 1);
    assert.match(
      typescript.flattenDiagnosticMessageText(shown[0].messageText, "\n"),
      /Property 'missing' does not exist/,
    );

    const checked = spawnSync(
      process.execPath,
      [path.join(__dirname, "check.cjs"), "-p", fixture.directory],
      { encoding: "utf8" },
    );

    assert.equal(checked.status, 1);
    assert.match(checked.stderr, /Property 'missing' does not exist/);
  }
};

test(
  "the editor and check share nested service paths and reject missing children",
  verifyNestedServiceTypes,
);

module.exports.verifyNestedServiceTypes = verifyNestedServiceTypes;

const verifyScopedServiceDiagnostics = async (context) => {
  for (const [code, token, relative = "components/sibling/async.ts"] of [
    [
      "export default async ({ services: { rates: { weekly } } }) => weekly();",
      "rates",
    ],
    ["export default async (input) => input.services.rates.weekly();", "rates"],
    [
      "export default async ({ services: available }) => { const alias = available; return alias.rates.weekly(); };",
      "rates",
    ],
    [
      "export default async ({ services: { billing: { invoices: { list } } } }) => list();",
      "invoices",
    ],
    [
      "export default async (input: { services: { rates: { weekly(): Promise<number> } } }) => input.services.rates.weekly();",
      "rates",
    ],
    [
      "export default async (input) => input.services['rates'].weekly();",
      "'rates'",
    ],
    [
      'export default async ({ services: { "rates": { weekly } } }) => weekly();',
      '"rates"',
    ],
    [
      "export const read = ({ services: { rates: { weekly } } }) => () => weekly();",
      "rates",
      "components/sibling/services/consumer/index.ts",
    ],
  ])
    await context.test(
      code,
      verifyScopedServiceRead.bind(undefined, code, token, relative),
    );
};

const verifyScopedServiceRead = async (code, token, relative, context) => {
  const fixture = createDiagnosticFixture(context, code, relative);
  writeDiagnosticFile(fixture.root, [
    "components/sibling/render.tsx",
    "export default () => null;",
  ]);
  writeDiagnosticFile(fixture.root, [
    "components/report/render.tsx",
    "export default () => null;",
  ]);
  writeDiagnosticFile(fixture.root, [
    "components/report/services/rates/index.ts",
    "export const weekly = () => () => Promise.resolve(7);",
  ]);
  writeDiagnosticFile(fixture.root, [
    "services/billing/index.ts",
    "export const total = () => () => 1;",
  ]);
  writeDiagnosticFile(fixture.root, [
    "components/report/services/billing/invoices/index.ts",
    "export const list = () => () => Promise.resolve([]);",
  ]);

  writeDiagnosticFile(fixture.root, [
    "services/rate/index.ts",
    "export const weekly = () => () => Promise.resolve(7);",
  ]);

  const source = typescript.createSourceFile(
    fixture.file,
    code,
    typescript.ScriptTarget.Latest,
    true,
  );

  const [issue] = diagnostics.collect(source, fixture.root);
  assert.ok(issue);
  assert.equal(issue.rule, "framework/service-scope");
  assert.equal(issue.start, code.lastIndexOf(token));
  const editor = createDiagnosticEditor(context, fixture);

  const shown = editor
    .getSemanticDiagnostics(fixture.file)
    .filter(isFrameworkDiagnostic);

  assert.equal(shown.length, 1);
  assert.equal(shown[0].start, issue.start);
  assert.equal(shown[0].length, issue.length);
  assert.equal(shown[0].messageText, diagnostics.describe(issue));

  const checked = spawnSync(
    process.execPath,
    [path.join(__dirname, "check.cjs"), "-p", fixture.directory],
    { encoding: "utf8" },
  );

  assert.equal(checked.status, 1, checked.stderr);
  assert.ok(
    checked.stderr.includes("[framework/service-scope]"),
    checked.stderr,
  );
  assert.ok(
    require("node:util")
      .stripVTControlCharacters(checked.stderr)
      .includes(`${path.basename(fixture.file)}:${issue.line}:${issue.column}`),
  );
  await assert.rejects(
    buildDiagnosticFixture(fixture),
    matchesDiagnostic.bind(undefined, issue),
  );
};

const verifyScopedServiceTypes = (context) => {
  const code =
    "export default async ({ services }) => { const visible: 'rates' extends keyof typeof services ? true : false = true; return services.rates.weekly(visible); };";

  const fixture = createDiagnosticFixture(
    context,
    code,
    "components/report/async.ts",
  );

  for (const [relative, source] of [
    ["components/report/render.tsx", "export default () => null;"],
    [
      "components/report/components/child/render.tsx",
      "export default () => null;",
    ],
    ["components/report/components/child/async.ts", code],
    ["components/sibling/render.tsx", "export default () => null;"],
    [
      "components/sibling/async.ts",
      "export default async ({ services }) => { const hidden: 'rates' extends keyof typeof services ? false : true = true; return hidden; };",
    ],
    [
      "components/report/services/rates/index.ts",
      "export const weekly = ({ services: { remote: { read } } }) => (value: boolean) => read(value);",
    ],
    [
      "services/remote/index.ts",
      "export const read = () => (value: boolean) => Promise.resolve(value ? 7 : 0);",
    ],
  ])
    writeDiagnosticFile(fixture.root, [relative, source]);
  const editor = createDiagnosticEditor(context, fixture);

  for (const relative of [
    "components/report/async.ts",
    "components/report/components/child/async.ts",
    "components/sibling/async.ts",
    "components/report/services/rates/index.ts",
  ]) {
    const shown = editor.getSemanticDiagnostics(
      path.join(fixture.root, relative),
    );

    assert.equal(
      shown.length,
      0,
      shown.map(describeServiceTypeDiagnostic).join("\n"),
    );
  }

  const checked = spawnSync(
    process.execPath,
    [path.join(__dirname, "check.cjs"), "-p", fixture.directory],
    { encoding: "utf8" },
  );

  assert.equal(checked.status, 0, checked.stderr);
};

const describeServiceTypeDiagnostic = (diagnostic) =>
  typescript.flattenDiagnosticMessageText(diagnostic.messageText, "\n");

module.exports.describeServiceTypeDiagnostic = describeServiceTypeDiagnostic;

const verifyScopedServiceClashes = async (context) => {
  const code = "export const weekly = () => () => Promise.resolve(7);";

  const fixture = createDiagnosticFixture(
    context,
    code,
    "components/report/services/rates/index.ts",
  );

  writeDiagnosticFile(fixture.root, [
    "components/report/render.tsx",
    "export default () => null;",
  ]);
  writeDiagnosticFile(fixture.root, ["services/rates/index.ts", code]);

  const [issue] = diagnostics.collect(
    typescript.createSourceFile(
      fixture.file,
      code,
      typescript.ScriptTarget.Latest,
      true,
    ),
    fixture.root,
  );

  assert.ok(issue);
  assert.equal(issue.rule, "framework/service-conflict");
  assert.ok(
    issue.explanation.includes(path.join(fixture.root, "services/rates")),
  );
  assert.ok(
    issue.explanation.includes(
      path.join(fixture.root, "components/report/services/rates"),
    ),
  );
  const editor = createDiagnosticEditor(context, fixture);

  const shown = editor
    .getSemanticDiagnostics(fixture.file)
    .filter(isFrameworkDiagnostic);

  assert.equal(shown.length, 1);
  assert.equal(shown[0].messageText, diagnostics.describe(issue));
  assert.equal(shown[0].start, issue.start);

  const checked = spawnSync(
    process.execPath,
    [path.join(__dirname, "check.cjs"), "-p", fixture.directory],
    { encoding: "utf8" },
  );

  assert.equal(checked.status, 1, checked.stderr);
  assert.ok(
    checked.stderr.includes("[framework/service-conflict]"),
    checked.stderr,
  );
  await assert.rejects(
    buildDiagnosticFixture(fixture),
    matchesDiagnostic.bind(undefined, issue),
  );
};

module.exports.verifyScopedServiceDiagnostics = verifyScopedServiceDiagnostics;

module.exports.verifyScopedServiceRead = verifyScopedServiceRead;

module.exports.verifyScopedServiceTypes = verifyScopedServiceTypes;

module.exports.verifyScopedServiceClashes = verifyScopedServiceClashes;

test(
  "build, check and editor reject a sibling's local service at the same key",
  verifyScopedServiceDiagnostics,
);

test(
  "local service types reach their owner and descendants and read global services",
  verifyScopedServiceTypes,
);

test(
  "visible local and global service names conflict in build, check and editor",
  verifyScopedServiceClashes,
);

const SESSION_REDUCERS = [
  {
    code: "export const replace = () => (_current: string) => (next: number) => next;",
    error: "current",
    name: "session reducer refuses a wrong explicit current type",
    value: "export default () => 6;",
  },
  {
    code: "export const overwrite = () => (_current: number) => (next: string) => next;",
    error: "string",
    name: "session reducer refuses a string result for a numeric leaf",
    value: "export default () => 6;",
  },
  {
    code: "export const add = () => current => (next: number) => current + next;",
    current: "number",
    name: "session reducer gives a numeric leaf its current type",
    value: "export default () => 6;",
  },
  {
    code: "export const convert = () => current => (next: string) => current + Number(next);",
    current: "number",
    name: "session reducer converts a string payload to a number",
    payload: "string",
    value: "export default () => 6;",
  },
  {
    code: "export const replace = () => current => (next: number | null) => current === null ? next : current + (next ?? 0);",
    current: "number | null",
    name: "session reducer preserves a nullable leaf",
    value: "export default (): number | null => null;",
  },
  {
    code: "export const replace = () => current => (next: 'dark' | 'light') => current === next ? current : next;",
    current: '"dark" | "light"',
    name: "session reducer preserves an option list union",
    options: "export default ['dark', 'light'] as const;",
    value: "export default () => 'dark';",
  },
  {
    code: "export const replace = () => (_current: 'dark' | 'light') => (next: string): string => next;",
    error: "string",
    name: "session reducer refuses a result outside its option list",
    options: "export default ['dark', 'light'] as const;",
    value: "export default () => 'dark';",
  },
  {
    code: "export const add = () => ({ count, label }) => (next: number) => ({ count: count + next, label });",
    name: "session reducer updates an object from current",
    value: "export default () => ({ count: 6, label: 'remaining' });",
  },
  {
    code: "export const replace = () => (_current: { count: number; label: string }) => (next: string) => ({ count: next, label: 'remaining' });",
    error: "count",
    name: "session reducer refuses a wrong object field type",
    value: "export default () => ({ count: 6, label: 'remaining' });",
  },
  {
    code: "export const replace = () => current => (next: number) => ({ ...current, count: current.count + next, selection: 'dark' as const });",
    group: true,
    name: "session reducer checks each child type in a group",
  },
];

const verifySessionReducer = async (entry, context) => {
  const relative = "store/slices/remaining/reducers.ts";
  const fixture = createDiagnosticFixture(context, entry.code, relative);

  for (const file of entry.group
    ? [
        ["store/slices/remaining/count/index.ts", "export default () => 6;"],
        [
          "store/slices/remaining/selection/index.ts",
          "export default () => 'dark';",
        ],
        [
          "store/slices/remaining/selection/options.ts",
          "export default ['dark', 'light'] as const;",
        ],
        [
          "store/slices/remaining/count/reducers/index.ts",
          "export const add = () => current => (next: number) => current + next;",
        ],
        [
          "store/slices/remaining/selection/reducers.ts",
          "export const replace = () => (_current: 'dark' | 'light') => (next: number) => next;",
        ],
      ]
    : [["store/slices/remaining/index.ts", entry.value]])
    writeDiagnosticFile(fixture.root, file);

  if (entry.options)
    writeDiagnosticFile(fixture.root, [
      "store/slices/remaining/options.ts",
      entry.options,
    ]);

  const { declareState } = await import("#framework/plugin/store.ts");
  const { treeOf } = await import("#framework/plugin/session.ts");
  writeDiagnosticFile(fixture.root, [
    "state.d.ts",
    declareState(treeOf(fixture.root)),
  ]);

  if (entry.payload)
    writeDiagnosticFile(fixture.root, [
      "consumer.ts",
      "import type { MarkerState } from './state'; export const convert = (session: MarkerState) => session.remaining.convert('7'); export const display = (session: MarkerState) => session.remaining.toFixed();",
    ]);

  const editor = createDiagnosticEditor(context, fixture);
  const shown = editor.getSemanticDiagnostics(fixture.file);

  if (entry.current) {
    const information = editor.getQuickInfoAtPosition(
      fixture.file,
      entry.code.indexOf("current"),
    );

    assert.equal(
      typescript.displayPartsToString(information.displayParts),
      `(parameter) current: ${entry.current}`,
    );
  }

  if (entry.error) {
    assert.equal(
      shown.length,
      1,
      shown.map(describeServiceTypeDiagnostic).join("\n"),
    );
    assert.match(
      describeServiceTypeDiagnostic(shown[0]),
      new RegExp(entry.error),
    );
    assert.equal(shown[0].file.fileName, fixture.file);
    assert.ok(shown[0].start <= entry.code.length);
  } else {
    assert.equal(
      shown.length,
      0,
      shown.map(describeServiceTypeDiagnostic).join("\n"),
    );

    if (entry.group) {
      const child = path.join(
        fixture.root,
        "store/slices/remaining/selection/reducers.ts",
      );

      const rejected = editor.getSemanticDiagnostics(child);
      assert.equal(
        rejected.length,
        1,
        rejected.map(describeServiceTypeDiagnostic).join("\n"),
      );
      assert.match(describeServiceTypeDiagnostic(rejected[0]), /number/);
      assert.equal(
        editor.getSemanticDiagnostics(
          path.join(
            fixture.root,
            "store/slices/remaining/count/reducers/index.ts",
          ),
        ).length,
        0,
      );
    }
  }

  const checked = spawnSync(
    process.execPath,
    [path.join(__dirname, "check.cjs"), "-p", fixture.directory],
    { encoding: "utf8" },
  );

  assert.equal(
    checked.status,
    entry.error || entry.group ? 1 : 0,
    checked.stderr,
  );

  if (entry.error || entry.group) {
    assert.match(checked.stderr, /reducers(?:\/index)?\.ts/);
    assert.match(checked.stderr, /TS(?:2322|1360)/);
  }
};

module.exports.SESSION_REDUCERS = SESSION_REDUCERS;

module.exports.verifySessionReducer = verifySessionReducer;

for (const entry of SESSION_REDUCERS)
  test(entry.name, verifySessionReducer.bind(undefined, entry));

const verifyDiagnosticPrograms = (context) => {
  const fixture = createDiagnosticFixture(
    context,
    'import { read } from "./helpers"; export const run = () => read.bind(null)(0);',
    "components/probe/read.ts",
  );

  const files = [
    [
      "components/probe/helpers.ts",
      'export { useState as read } from "react";',
    ],
    [
      "components/probe/async.ts",
      'import { read } from "./helpers"; export default ({ services }) => (read(0), services.hidden.run());',
    ],
    ["components/other/render.tsx", "export default () => null;"],
    [
      "components/other/services/hidden/index.ts",
      "export const run = () => () => 1;",
    ],
    [
      "services/first/index.ts",
      'export { read } from "../../components/probe/helpers";',
    ],
    ["services/second/index.ts", "export const run = () => () => 2;"],
  ];

  for (const entry of files) writeDiagnosticFile(fixture.root, entry);

  const sources = [
    diagnostics.parse(fixture.code, fixture.file),
    ...files.map(parseDiagnosticFile.bind(undefined, fixture.root)),
  ];

  const individual = sources.flatMap(
    collectDiagnosticSource.bind(undefined, fixture.root),
  );

  typescript.performance.enable();
  typescript.performance.clearMarks();

  try {
    assert.deepEqual(diagnostics.collect([], fixture.root), []);
    assert.equal(typescript.performance.getCount("beforeProgram"), 0);
    const found = diagnostics.collect(sources, fixture.root);

    assert.equal(typescript.performance.getCount("beforeProgram"), 1);
    assert.deepEqual(found, individual);
    assert.ok(found.some(isConsumerHookDiagnostic));
    assert.ok(found.some(isServiceScopeDiagnostic));
    assert.deepEqual(
      found.filter(isConsumerHookDiagnostic).map(readDiagnosticStart),
      [fixture.code.indexOf("read.bind"), files[1][1].indexOf("read(0)")],
    );
  } finally {
    typescript.performance.disable();
    typescript.performance.clearMarks();
  }
};

const parseDiagnosticFile = (root, [relative, code]) =>
  diagnostics.parse(code, path.join(root, relative));

const collectDiagnosticSource = (root, source) =>
  diagnostics.collect(source, root);

const isConsumerHookDiagnostic = (issue) =>
  issue.rule === "framework/consumer-hook";

const isServiceScopeDiagnostic = (issue) =>
  issue.rule === "framework/service-scope";

module.exports.verifyDiagnosticPrograms = verifyDiagnosticPrograms;

module.exports.parseDiagnosticFile = parseDiagnosticFile;

module.exports.collectDiagnosticSource = collectDiagnosticSource;

module.exports.isConsumerHookDiagnostic = isConsumerHookDiagnostic;

module.exports.isServiceScopeDiagnostic = isServiceScopeDiagnostic;

test(
  "one diagnostic pass shares one TypeScript program across hooks, imports and service scopes",
  verifyDiagnosticPrograms,
);

const verifyExistingProgram = (context) => {
  const { createMapping } = require("./transform.cjs");

  const code =
    'import { useState as state } from "react"; const read = state; export default ({ events }) => { events.map(read); return ((state: () => boolean) => state())(() => false); };';

  const fixture = createDiagnosticFixture(context, code);
  const prefix = "type Injected = { events: number[] };\n";
  const position = code.indexOf(" =>");
  const annotation = ": Injected";

  const text =
    prefix + code.slice(0, position) + annotation + code.slice(position);

  const source = diagnostics.parse(code, fixture.file);
  const bound = diagnostics.parse(text, fixture.file);
  const options = { noLib: true, noResolve: true, types: [] };

  const program = typescript.createProgram([fixture.file], options, {
    ...typescript.createCompilerHost(options),
    getSourceFile: readBoundSource.bind(undefined, bound),
  });

  const mapping = createMapping([
    { at: 0, length: prefix.length },
    { at: position, length: annotation.length },
  ]);

  const binding = diagnostics.bind(
    program,
    fixture.root,
    mapBoundPosition.bind(undefined, mapping),
  );

  context.mock.method(
    binding.checker,
    "getSymbolAtLocation",
    readModuleSymbol.bind(
      undefined,
      binding.checker.getSymbolAtLocation.bind(binding.checker),
    ),
  );
  context.mock.method(binding.checker, "getTypeAtLocation", failSourceRead);
  typescript.performance.enable();
  typescript.performance.clearMarks();

  try {
    const found = diagnostics.collect(source, fixture.root, binding);
    assert.equal(typescript.performance.getCount("beforeProgram"), 0);
    assert.deepEqual(found.map(readDiagnosticStart), [code.indexOf("read);")]);
    assert.equal(found[0].rule, "framework/consumer-hook");
  } finally {
    typescript.performance.disable();
    typescript.performance.clearMarks();
  }
};

const readBoundSource = (source, file) =>
  source.fileName === file ? source : undefined;

const mapBoundPosition = (mapping, file, position) => mapping.toSeen(position);

const readModuleSymbol = (read, node) => {
  assert.ok(typescript.isSourceFile(node));

  return read(node);
};

module.exports.verifyExistingProgram = verifyExistingProgram;

module.exports.readBoundSource = readBoundSource;

module.exports.mapBoundPosition = mapBoundPosition;

module.exports.readModuleSymbol = readModuleSymbol;

test(
  "consumer hooks reuse an existing transformed program without checking parameter properties",
  verifyExistingProgram,
);

const verifyUnboundSources = (context) => {
  const code =
    'import { read } from "./helpers"; export const run = () => read(0);';

  const fixture = createDiagnosticFixture(
    context,
    code,
    "components/probe/read.ts",
  );

  writeDiagnosticFile(fixture.root, [
    "components/probe/helpers.ts",
    "export const read = (value: number) => value;",
  ]);
  typescript.performance.enable();
  typescript.performance.clearMarks();

  try {
    assert.deepEqual(diagnostics.read(fixture.file, code, fixture.root), []);
    assert.equal(typescript.performance.getCount("beforeProgram"), 0);
    writeDiagnosticFile(fixture.root, [
      "components/probe/helper.story.ts",
      "export const read = () => 0;",
    ]);
    const isolated = 'export { read } from "./helper.story";';
    const [boundary] = diagnostics.read(fixture.file, isolated, fixture.root);
    assert.match(boundary.messageText, /test or story module/);
    assert.equal(typescript.performance.getCount("beforeProgram"), 0);
    writeDiagnosticFile(fixture.root, [
      "components/probe/helpers.ts",
      String.raw`export { \u0075seState as read } from "react";`,
    ]);
    const [hook] = diagnostics.read(fixture.file, code, fixture.root);
    assert.equal(hook.source, "framework/consumer-hook");
    assert.equal(hook.start, code.indexOf("read(0)"));
    assert.ok(typescript.performance.getCount("beforeProgram") > 0);
  } finally {
    typescript.performance.disable();
    typescript.performance.clearMarks();
  }
};

module.exports.verifyUnboundSources = verifyUnboundSources;

test(
  "hook-free imports need no binding and edits still detect escaped hooks",
  verifyUnboundSources,
);

const verifyAmbientRequire = (context) => {
  for (const [code, count] of [
    [
      'const { useState: read } = require("react"); export const run = () => read(0);',
      1,
    ],
    [
      'export const run = (require: (module: string) => { useState(value: number): number }) => require("react").useState(0);',
      0,
    ],
  ]) {
    const fixture = createDiagnosticFixture(
      context,
      code,
      "components/probe/read.ts",
    );

    const ambient = path.join(fixture.directory, "ambient.d.ts");
    writeFileSync(
      ambient,
      "declare function require(module: string): { useState(value: number): number };",
    );
    const options = { noLib: true, noResolve: true, types: [] };

    const program = typescript.createProgram(
      [fixture.file, ambient],
      options,
      typescript.createCompilerHost(options, true),
    );

    const found = diagnostics.read(
      fixture.file,
      code,
      fixture.root,
      diagnostics.bind(program, fixture.root),
    );

    assert.equal(found.length, count);

    if (count) assert.equal(found[0].source, "framework/consumer-hook");
  }
};

module.exports.verifyAmbientRequire = verifyAmbientRequire;

test(
  "existing programs distinguish ambient require declarations from local require bindings",
  verifyAmbientRequire,
);

const flagDefinitions = [
  "clients/flags/definitions.ts",
  "export const definitions = { deletions: { variants: { on: true, off: false } }, largeChangeAt: { variants: { soon: 10, usual: 50 } } }; export const fallbacks = { deletions: true, largeChangeAt: 50 };",
];

const verifyFlagTypes = (context) => {
  const fixture = createDiagnosticFixture(
    context,
    "export default ({ flags: { deletions, largeChangeAt } }) => deletions && largeChangeAt > 10;",
  );

  writeDiagnosticFile(fixture.root, flagDefinitions);
  writeDiagnosticFile(fixture.root, [
    "clients/flags/index.ts",
    "export default () => ({});",
  ]);
  const editor = createDiagnosticEditor(context, fixture);
  assert.deepEqual(editor.getSemanticDiagnostics(fixture.file), []);
  fixture.code =
    "export default ({ flags: { deletions, largeChangeAt } }) => deletions.toFixed() + largeChangeAt.toUpperCase();";

  const errors = createDiagnosticEditor(
    context,
    fixture,
  ).getSemanticDiagnostics(fixture.file);

  assert.equal(errors.length, 2);
  assert.ok(
    errors.some((error) => String(error.messageText).includes("boolean")),
  );
  assert.ok(
    errors.some((error) => String(error.messageText).includes("number")),
  );
};

const verifyFlagDiagnostic = async (context) => {
  const code = "export default ({ flags: { missing: chosen } }) => chosen;";
  const fixture = createDiagnosticFixture(context, code);
  writeDiagnosticFile(fixture.root, flagDefinitions);
  writeDiagnosticFile(fixture.root, [
    "clients/flags/index.ts",
    "export default () => ({});",
  ]);

  const [issue] = diagnostics.collect(
    typescript.createSourceFile(
      fixture.file,
      code,
      typescript.ScriptTarget.Latest,
      true,
    ),
    fixture.root,
  );

  const shown = createDiagnosticEditor(context, fixture)
    .getSemanticDiagnostics(fixture.file)
    .filter(isFrameworkDiagnostic);

  assert.equal(issue.rule, "framework/flags-key");
  assert.equal(issue.start, code.indexOf("missing"));
  assert.equal(issue.length, "missing".length);
  assert.equal(shown.length, 1);
  assert.equal(shown[0].start, issue.start);
  assert.equal(shown[0].length, issue.length);
  assert.equal(shown[0].messageText, diagnostics.describe(issue));

  const checked = spawnSync(
    process.execPath,
    [path.join(__dirname, "check.cjs"), "-p", fixture.directory],
    { encoding: "utf8" },
  );

  assert.equal(checked.status, 1, checked.stderr);
  assert.ok(
    checked.stderr.includes(diagnostics.describe(issue)),
    checked.stderr,
  );
  assert.ok(
    require("node:util")
      .stripVTControlCharacters(checked.stderr)
      .includes(`render.tsx:1:${issue.column}`),
    checked.stderr,
  );
  await assert.rejects(
    buildDiagnosticFixture(fixture),
    matchesDiagnostic.bind(undefined, issue),
  );
};

module.exports.flagDefinitions = flagDefinitions;

module.exports.verifyFlagDiagnostic = verifyFlagDiagnostic;

module.exports.verifyFlagTypes = verifyFlagTypes;

test("flag value types follow the provider definitions", verifyFlagTypes);

test(
  "unknown flag keys have the same diagnostic in build, check and editor",
  verifyFlagDiagnostic,
);
