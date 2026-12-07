// Types the arguments the framework injects:
// TypeScript sees each layer file with a type annotation inserted on the first parameter of
// the functions the framework calls. The source on disk never changes. The annotation is
// inserted inside one line, so every other line keeps its position.
//
// Shared by the tsserver plugin (index.cjs, for editors) and the command-line check (check.cjs).
//
// | File                                   | Functions annotated                   | Type                       |
// |----------------------------------------|---------------------------------------|----------------------------|
// | `components/…/render`                  | the default export                    | `RenderProps`, or `PreparedProps<props.ts>` |
// | `components/…/props`                   | the default export                    | `RenderProps`, with the file's own `Props` as what a parent passes |
// | `components/…/async`                   | the default and named exports                    | `ReadInjection<…>` for the default, `AsyncInjection<…>` for named exports |
// | `components/…/placeholder`, `…/error`  | the default export                    | `PlaceholderProps`, `ErrorProps` |
// | `services/**/index`                    | the default and every named export    | `Injection<…>`             |
// | `clients/*/index`                      | the default export                    | `ClientInjection`          |
//
// `Injection` and `AsyncInjection` carry this app's clients and services, written as a type
// from the folders: `{ rest: ReturnType<typeof import("…/clients/rest/index").default> }`, and
// `ServiceNode<typeof import("…/services/single-file/index")>` for each service.
const path = require("node:path");

const exportsOf = require("#framework/shared/exports.cjs");
const flags = require("#framework/shared/flags.cjs");
const folders = require("#framework/shared/folders.cjs");

const session = require("./session.cjs");

const {
  declaredEvents,
  declaredProps,
  declaresType,
  findLayer,
  isComponentFolder,
  listClients,
  listServices,
} = folders;

const quote = (value) => JSON.stringify(value);

const LAYERS = new Set([
  "acl",
  "render",
  "props",
  "async",
  "placeholder",
  "error",
  "handlers",
  "shortcuts",
  "i18n",
  "state",
]);

/**
 * @param {typeof import('typescript')} ts
 * @param {{ root: string, runtime?: string }} options `root`: the framework's root folder, absolute.
 */
function createTransformer(ts, { root, runtime = "framework" }) {
  const types = `import(${JSON.stringify(runtime)})`;

  const moduleType = (file) =>
    `typeof import(${JSON.stringify(folders.posix(folders.stripExtension(file)))})`;

  /** What the framework calls in this file, or null when it calls nothing. */
  function kind(fileName) {
    const file = path.normalize(fileName);

    if (
      !file.startsWith(root + path.sep) ||
      file.includes(`${path.sep}node_modules${path.sep}`) ||
      !folders.CODE.test(file)
    )
      return null;
    const parts = folders.posix(path.relative(root, file)).split("/");
    const base = folders.stripExtension(parts.at(-1));

    if (parts[0] === "store" && parts[1] === "slices") {
      if (
        base !== "reducers" &&
        !(base === "index" && parts.at(-2) === "reducers")
      )
        return null;

      const slice = session.find(root, file);

      return slice ? { name: "session", slice } : null;
    }

    // A client may sit in a group, `clients/rest/axios/index.ts`, but not inside another client.
    if (
      parts[0] === "clients" &&
      parts.length >= 3 &&
      base === "index" &&
      parts.slice(2, -1).every(hasNoIndex.bind(undefined, root, parts))
    )
      return { name: "client" };

    if (
      folders.findServiceRoot(root, file) &&
      parts.length >= 3 &&
      base === "index"
    )
      return { name: "service" };

    if (parts[0] !== "components") return null;

    if (parts.at(-3) === "forms" && base === "options") {
      const schema = findLayer(path.dirname(file), "schema");

      return schema ? { name: "form-options", schema } : null;
    }

    // A layer is `<layer>.<ext>` in a component folder, or `<layer>/index.<ext>`.
    const candidates = [
      { dir: path.dirname(file), layer: base },
      {
        dir: path.dirname(path.dirname(file)),
        folder: true,
        layer: path.basename(path.dirname(file)),
      },
    ];

    for (const { dir, folder, layer } of candidates) {
      if (folder && base !== "index") continue;

      if (LAYERS.has(layer) && isComponentFolder(root, dir))
        return { dir, name: layer };
    }

    return null;
  }

  function trees(fileName) {
    // `[name, module]` and `[path, module]` entries; the runtime's types build the trees from
    // them, so hovers show the clients and operations, not this text.
    const entry = (name, file) =>
      `[${JSON.stringify(name)}, ${moduleType(file)}]`;

    const union = (entries) => (entries.length ? entries.join(" | ") : "never");

    const clients = listClients(root).map(
      describeClient.bind(undefined, entry),
    );

    const services = folders
      .visibleServices(listServices(root), fileName)
      .map(describeService.bind(undefined, entry));

    const value = {
      clients: `${types}.Clients<${union(clients)}>`,
      services: `${types}.ServiceTree<${union(services)}>`,
    };

    value.signature = String(hash(value.clients + value.services));

    return value;
  }

  const typeImport = (file) =>
    `import(${JSON.stringify(folders.posix(folders.stripExtension(file)))})`;

  /** Whether a client's default export destructures a marker, `environment` or `session`. */
  function usesMarkers(text, fileName) {
    const source = ts.createSourceFile(
      fileName,
      text,
      ts.ScriptTarget.Latest,
      true,
    );

    const parameter = exportsOf.readDefault(ts, source)?.parameters[0];

    return Boolean(
      parameter &&
      ts.isObjectBindingPattern(parameter.name) &&
      parameter.name.elements.some(readsEnvironment.bind(undefined, source)),
    );
  }

  const parametersOf = (directory) =>
    folders
      .readParameters(folders.componentPath(root, directory))
      .map(quote)
      .join(" | ") || "never";

  const describeForm = ({ defaults, name, schema }) =>
    `${JSON.stringify(name)}: ${types}.FormFromSchema<typeof ${typeImport(schema)}.default, typeof ${typeImport(defaults)}.default>`;

  const describeForms = (directory) => {
    const forms = folders.listForms(directory);

    return forms.length
      ? ` & { forms: { ${forms.map(describeForm).join("; ")} } }`
      : "";
  };

  const describe = (features, directory, fallback = false) => {
    const { outlet } = features.route;

    const read =
      fallback && features.async.callable ? null : features.route.read;

    const parameters = parametersOf(directory);

    return `${types}.RouteProps<${read ? moduleType(read) : "undefined"}, ${outlet}${parameters === "never" ? "" : `, ${parameters}`}>${describeForms(directory)}`;
  };

  function annotation(found, text, fileName) {
    const type = annotateLayer(found, text, fileName);
    const definitions = flags.locate(root);

    return definitions &&
      [
        "acl",
        "async",
        "error",
        "handlers",
        "placeholder",
        "props",
        "render",
        "shortcuts",
      ].includes(found.name)
      ? `${type} & { flags: ${types}.FlagValues<${moduleType(definitions)}.definitions> }`
      : type;
  }

  function annotateLayer(found, text, fileName) {
    const { clients, services } = trees(fileName);

    if (found.name === "acl") return `${types}.AclInjection<${services}>`;

    if (found.name === "async")
      return `${types}.AsyncInjection<${clients}, ${services}>`;

    if (found.name === "client")
      return usesMarkers(text, fileName)
        ? `${types}.ClientMarkers`
        : `${types}.ClientInjection`;

    if (found.name === "service")
      return `${types}.Injection<${clients}, ${services}>`;
    const features = folders.featuresOf(root, found.dir);

    switch (found.name) {
      case "error":
      case "placeholder": {
        // A fallback stands in the component's place, so it receives what the component's parent passed.
        const i18n = features.i18n.declared ? features.i18n.file : null;
        const passed = declaredProps(found.dir);
        const name = found.name === "error" ? "ErrorProps" : "PlaceholderProps";

        const parameters = passed
          ? [
              i18n ? moduleType(i18n) : "undefined",
              `${typeImport(passed)}.Props`,
            ]
          : i18n
            ? [moduleType(i18n)]
            : [];

        if (i18n) {
          if (!passed) parameters.push("unknown");

          parameters.push(
            JSON.stringify(folders.posix(path.relative(root, found.dir))),
          );
        }

        return `${types}.${name}${parameters.length ? `<${parameters.join(", ")}>` : ""} & ${describe(features, found.dir, true)}`;
      }

      case "handlers":
      case "props":
      case "render":
      case "shortcuts": {
        // The render receives its messages directly, even when props.ts shapes its other values.
        const shaping = features.props.callable ? features.props.file : null;

        const handlers =
          features.handlers.callable ||
          features.render.reads.includes("handlers") ||
          features.render.reads.includes("*")
            ? features.handlers.file
            : null;

        const handlerType = handlers
          ? features.handlers.callable
            ? moduleType(handlers)
            : "{}"
          : "undefined";

        const layers = [];
        const parameters = parametersOf(found.dir);

        if (parameters !== "never") layers.push(`parameters: ${parameters}`);
        const route = features.route.read;

        if (route) layers.push(`route: ${moduleType(route)}`);

        if (features.route.outlet) layers.push("outlet: true");
        const state = features.state.callable ? features.state.file : null;

        // The props layer runs before the flow, which takes its output.
        if (state && found.name !== "props") {
          layers.push(`state: ${moduleType(state)}`);
          // The folder's types.ts declares what each event carries.
          const events = declaredEvents(found.dir);

          if (events) layers.push(`events: ${typeImport(events)}.Events`);
        }

        if (["render", "shortcuts"].includes(found.name) && handlers)
          layers.push(`handlers: ${handlerType}`);

        const i18n =
          found.name === "props" || !features.i18n.declared
            ? null
            : features.i18n.file;

        if (i18n) layers.push(`i18n: ${moduleType(i18n)}`);
        // A component can declare the props its parent passes.
        const passed = declaredProps(found.dir);

        if (passed) layers.push(`passed: ${typeImport(passed)}.Props`);

        if (i18n)
          layers.push(
            `path: ${JSON.stringify(folders.posix(path.relative(root, found.dir)))}`,
          );
        const folder = `{ ${layers.join("; ")} }`;
        const render = `${types}.RenderProps<${folder}>${describeForms(found.dir)}`;

        if (["render", "shortcuts"].includes(found.name) && shaping)
          return `${types}.PreparedProps<${moduleType(shaping)}, ${handlerType}, ${render}> & ${types}.Access${state ? ` & ${types}.ChartedProps<${folder}>` : ""} & ${describe(features, found.dir)}`;

        return found.name === "handlers"
          ? `${types}.HandlerArgs<${folder}, ${clients}, ${services}, ${shaping ? moduleType(shaping) : "undefined"}, ${features.async.file ? moduleType(features.async.file) : "undefined"}>${describeForms(found.dir)}`
          : render;
      }

      default:
        return null;
    }
  }

  /**
   * An arrow function's one parameter written without parentheses (`services => …`), or nothing.
   * Annotations on it need parentheses around it: `services: T => …` is not TypeScript.
   */
  const bareParameter = (fn, source) =>
    ts.isArrowFunction(fn) &&
    !fn.getChildren(source).some(isOpenParenthesis.bind(undefined, ts))
      ? bareSpan(fn.parameters[0], source)
      : undefined;

  /** @param {import("typescript").ParameterDeclaration | undefined} parameter @param {import("typescript").SourceFile} source */
  const bareSpan = (parameter, source) =>
    parameter
      ? { end: parameter.end, start: parameter.getStart(source) }
      : undefined;

  /** The return type of the arrow functions of a layer, where the framework fixes it. */
  const returnTypes = {
    acl: "boolean",
    shortcuts: `${types}.Shortcuts `,
  };

  /** Where annotations go: after the first parameter's name of each function the framework calls. */
  function points(text, fileName, found) {
    if (found.name === "form-options") {
      const source = ts.createSourceFile(
        fileName,
        text,
        ts.ScriptTarget.Latest,
        true,
      );

      const expression = source.statements.find(
        ts.isExportAssignment,
      )?.expression;

      const schema = `typeof ${typeImport(found.schema)}.default`;

      return expression
        ? [
            {
              at: expression.end,
              inserted: ` satisfies ${types}.FormOptions<(${schema})["Encoded"], (${schema})["Type"]>`,
            },
          ]
        : [];
    }

    if (found.name === "session")
      return session.check(ts, text, fileName, found.slice);

    if (found.name === "i18n") return [];

    if (found.name === "state") return statePoints(text, fileName, found);

    const named = ["async", "handlers", "service"].includes(found.name);

    const source = ts.createSourceFile(
      fileName,
      text,
      ts.ScriptTarget.Latest,
      true,
    );

    const functions = exportsOf.read(ts, source, named);

    return functions.flatMap(
      readReturn.bind(
        undefined,
        returnTypes,
        found,
        ts,
        source,
        bareParameter,
        types,
        trees,
        fileName,
        root,
      ),
    );
  }

  /**
   * A state file's functions, each with what it receives (a draft of the state layer): the default
   * export the services and the prepared props, `context` the prepared props
   * the component first rendered with, and every other export, a check, a change or an input,
   * XState's context and event and the prepared props.
   */
  function statePoints(text, fileName, found) {
    const source = ts.createSourceFile(
      fileName,
      text,
      ts.ScriptTarget.Latest,
      true,
    );

    const { clients, services } = trees(fileName);
    const self = moduleType(fileName);
    const result = [];
    // The flow takes the folder's prepared props: the props layer's output, when it has one.
    const folder = [];
    const features = folders.featuresOf(root, found.dir);
    const route = features.route.read;

    if (route) folder.push(`route: ${moduleType(route)}`);
    const i18n = features.i18n.declared ? features.i18n.file : null;

    if (i18n)
      folder.push(
        `i18n: ${moduleType(i18n)}`,
        `path: ${JSON.stringify(folders.posix(path.relative(root, found.dir)))}`,
      );
    const passed = declaredProps(found.dir);

    if (passed) folder.push(`passed: ${typeImport(passed)}.Props`);

    const shaping = features.props.callable ? features.props.file : null;

    const prepared = `${types}.FolderProps<${shaping ? moduleType(shaping) : "undefined"}, { ${folder.join("; ")} }>${describeForms(found.dir)}`;

    const annotate = (fn, type) => {
      const parameter = fn.parameters[0];

      if (parameter && !parameter.type && !parameter.dotDotDotToken)
        result.push({
          at: (parameter.questionToken ?? parameter.name).end,
          bare: bareParameter(fn, source),
          type,
        });
    };

    // The exported functions by name, and the chart: the default export.
    const functions = new Map();
    const charts = [];

    for (const statement of source.statements) {
      if (exportsOf.isDefault(ts, statement)) charts.push(statement.expression);
      else if (exportsOf.isNamed(ts, statement))
        for (const declaration of statement.declarationList.declarations)
          if (
            declaration.initializer &&
            ts.isArrowFunction(declaration.initializer)
          )
            functions.set(
              declaration.name.getText(source),
              declaration.initializer,
            );
    }

    const declaration = declaredEvents(found.dir);

    const events = declaration
      ? `${typeImport(declaration)}.Events`
      : "undefined";

    const received = receivedEvents(charts, events, functions);

    for (const chart of charts)
      annotate(
        chart,
        `${types}.StateInjection<${clients}, ${services}, ${prepared}, ${features.async.file ? moduleType(features.async.file) : "undefined"}> & ${describe(features, found.dir)}${flags.locate(root) ? ` & { flags: ${types}.FlagValues<${moduleType(flags.locate(root))}.definitions> }` : ""}`,
      );

    for (const [name, fn] of functions)
      annotate(
        fn,
        name === "context"
          ? `${types}.StateStart<${prepared}>`
          : `${types}.StateArgs<${self}, ${prepared}${received.has(name) ? `, ${[...received.get(name)].join(" | ")}` : ""}>`,
      );

    return result;
  }

  /** A property's name as written, when it is an identifier or a string. */
  const keyOf = (property) =>
    ts.isIdentifier(property.name) || ts.isStringLiteral(property.name)
      ? property.name.text
      : undefined;

  /** Whether an identifier refers to something, rather than naming a property. */
  const isReference = (node) =>
    !(
      (ts.isPropertyAssignment(node.parent) && node.parent.name === node) ||
      (ts.isPropertyAccessExpression(node.parent) && node.parent.name === node)
    );

  /**
   * The events each of a flow's functions receives, by name: a check or a
   * change a transition names receives that transition's event, `on`'s as the folder's `Events`
   * declares it, `onDone`'s and `onError`'s as XState sends them. One referenced anywhere else in
   * the chart, such as an input, receives the loose event there; one the chart never names keeps
   * the loose event.
   */
  function receivedEvents(charts, events, functions) {
    // The event of each reference a transition makes, by the reference's node.
    const transitions = new Map();
    const received = new Map();

    const mark = (transition, event) => {
      const options = ts.isArrayLiteralExpression(transition)
        ? transition.elements
        : [transition];

      for (const option of options)
        if (ts.isObjectLiteralExpression(option))
          for (const property of option.properties)
            if (
              ts.isPropertyAssignment(property) &&
              ["actions", "guard"].includes(keyOf(property))
            )
              for (const reference of ts.isArrayLiteralExpression(
                property.initializer,
              )
                ? property.initializer.elements
                : [property.initializer])
                transitions.set(reference, event);
    };

    const visit = (node) => {
      if (ts.isPropertyAssignment(node)) {
        const key = keyOf(node);

        if (key === "on" && ts.isObjectLiteralExpression(node.initializer))
          for (const event of node.initializer.properties)
            if (ts.isPropertyAssignment(event) && keyOf(event) !== undefined)
              mark(
                event.initializer,
                `${types}.Received<${events}, ${JSON.stringify(keyOf(event))}>`,
              );

        if (key === "onDone") mark(node.initializer, `${types}.StateDone`);

        if (key === "onError") mark(node.initializer, `${types}.StateError`);
      }

      if (
        ts.isIdentifier(node) &&
        functions.has(node.text) &&
        isReference(node)
      )
        received.set(
          node.text,
          new Set([
            ...(received.get(node.text) ?? []),
            transitions.get(node) ?? `${types}.StateEvent`,
          ]),
        );

      ts.forEachChild(node, visit);
    };

    for (const chart of charts) visit(chart);

    return received;
  }

  return {
    /** Whether the framework injects into this file. */
    isLayer: isLayer.bind(undefined, kind),

    /** Changes when the annotation's text would change for reasons outside the file. */
    signature: describeSignature.bind(undefined, kind, trees, root),

    /**
     * The file as TypeScript should see it, and where text was inserted: `[{ at, length }]`,
     * `at` in the original text, in order. `createMapping` turns positions between the two.
     * @param {string} fileName @param {string} text
     */
    transform: transformSource.bind(undefined, kind, points, annotation),
  };
}

/**
 * Positions between a file's original text and the text TypeScript sees. A position inside an
 * inserted annotation maps to where the annotation was inserted.
 */
function createMapping(insertions) {
  return {
    /** A position in the text TypeScript sees, in the original. */
    toOriginal: toOriginal.bind(undefined, insertions),
    /** An original position, in the text TypeScript sees. */
    toSeen: toSeen.bind(undefined, insertions),
  };
}

function hash(text) {
  let value = 0;

  for (let index = 0; index < text.length; index += 1)
    value = (value * 31 + text.charCodeAt(index)) | 0;

  return value >>> 0;
}

module.exports = {
  addEdit,
  addLength,
  compareEdits,
  comparePoints,
  createMapping,
  createTransformer,
  declaredEvents,
  declaredProps,
  declaresType,
  describeClient,
  describeService,
  describeSignature,
  findLayer,
  hash,
  hasNoIndex,
  insertEdit,
  isAfter,
  isComponentFolder,
  isLayer,
  isOpenParenthesis,
  LAYERS,
  listClients,
  listServices,
  mapOriginal,
  quote,
  readReturn,
  readsEnvironment,
  toOriginal,
  toSeen,
  transformSource,
};

function hasNoIndex(root, parts, _entry, position) {
  return !findLayer(path.join(root, ...parts.slice(0, position + 2)), "index");
}

function describeClient(entry, client) {
  return entry(folders.clientName(client), client.index);
}

function describeService(entry, service) {
  return entry(
    service.segments.map(folders.camelCase).join("."),
    service.index,
  );
}

function readsEnvironment(source, element) {
  return ["environment", "session"].includes(
    (element.propertyName ?? element.name).getText(source),
  );
}

function isOpenParenthesis(typescript, child) {
  return child.kind === typescript.SyntaxKind.OpenParenToken;
}

function readReturn(
  returnTypes,
  found,
  typescript,
  source,
  bareParameter,
  types,
  trees,
  fileName,
  root,
  callable,
) {
  const parameter = callable.parameters[0];

  const returned =
    Object.hasOwn(returnTypes, found.name) &&
    !callable.type &&
    typescript.isArrowFunction(callable)
      ? [
          {
            at: callable.equalsGreaterThanToken.getStart(source),
            type: returnTypes[found.name],
          },
        ]
      : [];

  if (!parameter || parameter.type || parameter.dotDotDotToken) return returned;

  return [
    ...returned,
    {
      at: (parameter.questionToken ?? parameter.name).end,
      bare: bareParameter(callable, source),
      type:
        found.name === "async" &&
        callable === exportsOf.readDefault(typescript, source)
          ? `${types}.ReadInjection<${trees(fileName).clients}, ${trees(fileName).services}, ${folders.readParameters(folders.componentPath(root, found.dir)).map(quote).join(" | ") || "never"}>`
          : undefined,
    },
  ];
}

function isLayer(kind, fileName) {
  return kind(fileName) !== null;
}

function describeSignature(kind, trees, root, fileName) {
  const found = kind(fileName);

  if (!found) return "";

  if (found.slice) return session.describeState(found.slice);

  const passed = found.dir ? declaredProps(found.dir) : null;
  const events = found.dir ? declaredEvents(found.dir) : null;

  return `${trees(fileName).signature}:${passed ?? ""}:${events ?? ""}:${found.dir ? JSON.stringify(folders.featuresOf(root, found.dir)) : ""}`;
}

/** @param {string} fileName @param {string} text */
function transformSource(kind, points, annotation, fileName, text) {
  const found = kind(fileName);

  if (!found) return { insertions: [], text };

  const foundPoints = points(text, fileName, found).sort(comparePoints);

  // What goes where. At one position: the parameter's annotation, then the parenthesis that
  // closes a bare parameter.
  const edits = new Map();

  const add = addEdit.bind(undefined, edits);

  for (const point of foundPoints) {
    if (point.inserted) {
      add(point.at, 0, point.inserted);
      continue;
    }

    const type = point.type ?? annotation(found, text, fileName);

    if (!type) continue;
    add(point.at, 0, `: ${type}`);

    if (point.bare) {
      add(point.bare.start, -1, "(");
      add(point.bare.end, 1, ")");
    }
  }

  const insertions = [];

  const { from, output } = [...edits.values()]
    .sort(compareEdits)
    .reduce(insertEdit.bind(undefined, text, insertions), {
      from: 0,
      output: "",
    });

  return { insertions, text: output + text.slice(from) };
}

/**
 * @param {string} text
 * @param {{ at: number, length: number }[]} insertions
 * @param {{ from: number, output: string }} previous
 * @param {{ at: number, inserted: string }} edit
 */
function insertEdit(text, insertions, { from, output }, { at, inserted }) {
  const last = insertions.at(-1);

  if (last && last.at === at) last.length += inserted.length;
  else insertions.push({ at, length: inserted.length });

  return { from: at, output: output + text.slice(from, at) + inserted };
}

function comparePoints(first, second) {
  return first.at - second.at;
}

function compareEdits(first, second) {
  return first.at - second.at || first.order - second.order;
}

/** @param {{ at: number, length: number }[]} insertions @param {number} position */
function toOriginal(insertions, position) {
  const { mapped, shift } = insertions.reduce(
    mapOriginal.bind(undefined, position),
    { mapped: null, shift: 0 },
  );

  return mapped ?? position - shift;
}

/**
 * @param {number} position
 * @param {{ mapped: null | number, shift: number }} previous
 * @param {{ at: number, length: number }} insertion
 * @returns {{ mapped: null | number, shift: number }}
 */
function mapOriginal(position, previous, { at, length }) {
  if (previous.mapped !== null) return previous;
  const start = at + previous.shift;

  if (position < start)
    return { mapped: position - previous.shift, shift: previous.shift };

  if (position < start + length) return { mapped: at, shift: previous.shift };

  return { mapped: null, shift: previous.shift + length };
}

/** @param {{ at: number, length: number }[]} insertions @param {number} position */
function toSeen(insertions, position) {
  const end = insertions.findIndex(isAfter.bind(undefined, position));
  const before = end === -1 ? insertions : insertions.slice(0, end);

  return position + before.reduce(addLength, 0);
}

/** @param {number} position @param {{ at: number }} insertion */
function isAfter(position, { at }) {
  return at > position;
}

/** @param {number} total @param {{ length: number }} insertion */
function addLength(total, { length }) {
  return total + length;
}

function addEdit(edits, position, order, inserted) {
  return edits.set(`${position}:${order}`, { at: position, inserted, order });
}
