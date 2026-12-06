import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync, statSync } from "node:fs";
import type { Dirent } from "node:fs";
import path from "node:path";
import test from "node:test";
import type { TestContext } from "node:test";

import { read, run } from "#framework/cli/index.ts";
import type { Explanation } from "#framework/cli/index.ts";

import { read as explain } from "./explain.ts";
import type { File, Input } from "./explain.ts";
import { rootOf } from "./fixture.ts";
import { transform as transformFlags } from "./flags.ts";
import { transform as transformForms } from "./forms.ts";
import { resolveOptions } from "./index.ts";
import { transform as transformRoutes } from "./route-data.ts";

export const repository = path.resolve(import.meta.dirname, "../..");

export const editor =
  "src/components/app/routes/products/routes/:id/routes/edit";

export const find = (report: Explanation, layer: string) => {
  const file = report.files.find(matchesLayer.bind(undefined, layer));
  assert.ok(file, layer);

  return file;
};

export const matchesLayer = (layer: string, file: File) => file.layer === layer;

export const matchesInput = (name: string, input: Input) =>
  input.path.join(".") === name;

export const verifyEditor = () => {
  const report = read(editor, repository);
  assert.equal(report.status, "explained");
  assert.equal(report.route.template, "/products/:id/edit");
  assert.deepEqual(report.route.parameters, [
    { folder: "src/components/app/routes/products/routes/:id", name: "id" },
  ]);
  assert.ok(report.services.some(matchesService.bind(undefined, "products")));
  assert.ok(find(report, "state").inputs.every(isDefault));
  const reading = find(report, "async");
  assert.match(reading.query?.binding ?? "", /useSuspenseQueries/);
  assert.equal(
    reading.inputs.find(matchesInput.bind(undefined, "params.id"))?.binding,
    'useParams()["id"]',
  );
  assert.equal(
    reading.inputs.find(matchesInput.bind(undefined, "services.products.get"))
      ?.owner,
    "src/services/products/index.ts",
  );
  assert.equal(
    find(report, "props").inputs.find(
      matchesInput.bind(undefined, "routes.navigate"),
    )?.binding,
    "useNavigate()",
  );
  const rendering = find(report, "render");
  // The category field lives in its own folder, edit/components/category.
  assert.equal(rendering.registrations.length, 5);
  assert.ok(
    rendering.inputs.some(
      matchesInput.bind(undefined, "forms.product.fields.title"),
    ),
  );
  const file = path.join(repository, rendering.file);

  const lowered = transformForms(
    path.join(repository, "src"),
    readFileSync(file, "utf8"),
    file,
  );

  assert.ok(lowered);
  rendering.registrations.forEach(
    verifyRegistration.bind(undefined, lowered.code),
  );
  const props = path.join(repository, find(report, "props").file);

  const transformed = transformRoutes(
    {
      root: path.join(repository, "src"),
      runtime: path.join(repository, "framework/runtime/index.ts"),
    },
    readFileSync(props, "utf8"),
    props,
  );

  assert.match(transformed?.code ?? "", /useNavigate/);
};

export const verifyRegistration = (
  code: string,
  registration: File["registrations"][number],
) => assert.ok(code.includes(registration.binding));

export const matchesService = (
  name: string,
  service: Explanation["services"][number],
) => service.name === name;

export const isDefault = (input: Input) => input.callable === "default";

export const verifyDiagnostics = (context: TestContext) => {
  const cwd = rootOf(context, {
    "src/components/app/render.tsx":
      'import { useNavigation } from "react-router";\nexport default () => useNavigation();\n',
  });

  const before = snapshot(cwd);
  const report = read("src/components/app/render.tsx", cwd);
  assert.equal(report.status, "diagnostics");

  const issue = report.diagnostics.find(
    matchesRule.bind(undefined, "framework/consumer-hook"),
  );

  assert.ok(issue);
  assert.equal(issue.file, "src/components/app/render.tsx");
  assert.equal(issue.line, 2);
  assert.equal(issue.column, 22);
  assert.match(issue.repair, /routes.navigation/);
  assert.deepEqual(
    snapshot(cwd),
    before,
    "explanation must neither create nor modify files",
  );
  assert.equal(run(["src/components/app", "--json"], cwd).code, 1);
};

export const matchesRule = (
  rule: string,
  issue: Explanation["diagnostics"][number],
) => issue.rule === rule;

export const snapshot = (directory: string) =>
  readdirSync(directory, { recursive: true, withFileTypes: true })
    .filter(isRegularFile)
    .map(inspect);

export const isRegularFile = (entry: Dirent) => entry.isFile();

export const inspect = (entry: Dirent) => {
  const file = path.join(entry.parentPath, entry.name);
  const status = statSync(file);

  return { file, modified: status.mtimeMs, source: readFileSync(file, "utf8") };
};

export const verifyFlags = (context: TestContext) => {
  const cwd = rootOf(context, {
    "src/clients/flags/definitions.ts":
      'export const fallbacks = { enabled: true, speed: 2, label: "hello", options: { title: "test" } };\n',
    "src/components/app/render.tsx":
      "export default ({ flags: { enabled: visible, speed, label, options: { title } } }) => <p>{visible}{speed}{label}{title}</p>;\n",
  });

  const options = resolveOptions({
    cwd,
    root: "src",
    runtime: "framework/runtime/index.ts",
  });

  const file = path.join(options.root, "components/app/render.tsx");
  const result = explain(options, file);
  assert.equal(result.failure, null);
  assert.deepEqual(result.inputs.map(readFlag), [
    { hook: "useBooleanFlagValue", name: "enabled", type: "boolean" },
    { hook: "useNumberFlagValue", name: "speed", type: "number" },
    { hook: "useStringFlagValue", name: "label", type: "string" },
    { hook: "useObjectFlagValue", name: "options", type: "object" },
  ]);
  assert.equal(result.inputs[0]?.local, "visible");
  const output = transformFlags(options, readFileSync(file, "utf8"), file);
  assert.ok(output);
  result.inputs.forEach(verifyFlag.bind(undefined, output.code));
};

export const readFlag = (input: Input) => input.flag;

export const verifyFlag = (code: string, input: Input) =>
  assert.ok(code.includes(input.binding));

export const verifyJson = (context: TestContext) => {
  const root = rootOf(context, {
    "routes/project/src/components/app/render.tsx":
      "export default ({ title }) => <p>{title}</p>;\n",
  });

  const cwd = path.join(root, "routes/project");

  const result = run(["src/components/app/render.tsx", "--json"], cwd);
  assert.equal(result.code, 0);
  const decoded: Explanation = JSON.parse(result.output);
  assert.equal(decoded.version, 1);
  assert.equal(decoded.phase, "saved-source-development");
  assert.equal(decoded.route.template, "/");
  assert.deepEqual(decoded, read("src/components/app/render.tsx", cwd));

  const stdout = execFileSync(
    process.execPath,
    [
      path.join(repository, "framework/cli/index.ts"),
      "src/components/app/render.tsx",
      "--json",
    ],
    { cwd, encoding: "utf8" },
  );

  assert.deepEqual(JSON.parse(stdout), decoded);
  assert.equal(run(["src/missing", "--json"], cwd).code, 2);

  const invalid: Explanation = JSON.parse(
    run(["src/missing", "--json"], cwd).output,
  );

  assert.equal(invalid.status, "error");
  assert.match(run(["src/components/app"], cwd).output, /title.*incomingProps/);
};

await test(
  "explain follows the Product Editor's compiler wiring",
  verifyEditor,
);

await test(
  "explain preserves shared diagnostic positions and repairs without writes",
  verifyDiagnostics,
);

await test(
  "explain and the flag transform select the same typed hooks",
  verifyFlags,
);

await test(
  "explain emits one versioned JSON object and distinguishes invalid targets",
  verifyJson,
);
