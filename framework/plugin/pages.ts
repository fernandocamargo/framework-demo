import { readFileSync } from "node:fs";
import path from "node:path";
import typescript from "typescript";
import type { Plugin, Rolldown } from "vite";

import folders from "#framework/shared/folders.cjs";
import { scanRoutes } from "#framework/shared/routes.ts";
import type { ScannedRoute } from "#framework/shared/types.ts";

import { locate } from "./index.ts";
import { prefixOf } from "./registry.ts";
import {
  demandsIn,
  pathOf,
  readOperationNames,
  servicesNamed,
} from "./services.ts";
import type { ServiceDemand as Demand, Injected, Service } from "./types.ts";

export const isChunk = (
  output: Rolldown.OutputAsset | Rolldown.OutputChunk,
): output is Rolldown.OutputChunk => output.type === "chunk";

export const isTop = ({ name, owner }: ScannedRoute) =>
  owner === "components/app" && !name.startsWith(":");

export const describe = (root: string, route: ScannedRoute) => ({
  render: folders.findLayer(path.join(root, route.folder), "render"),
  route,
});

export const contains = (
  plan: ReturnType<typeof describe>,
  identifier: string,
) =>
  identifier === plan.render ||
  identifier.endsWith(`/routes/${plan.route.folder}/loader.js`);

export const matches = (
  plan: ReturnType<typeof describe>,
  { moduleIds }: Rolldown.OutputChunk,
) => moduleIds.some(contains.bind(undefined, plan));

export const visit = (
  bundle: Rolldown.OutputBundle,
  visited: Set<string>,
  file: string,
) => {
  const chunk = bundle[file];

  if (!chunk || chunk.type !== "chunk" || visited.has(file)) return;

  visited.add(file);
  chunk.imports.forEach(visit.bind(undefined, bundle, visited));
};

export const readFileName = ({ fileName }: Rolldown.OutputChunk) => fileName;

export const readModules = ({ moduleIds }: Rolldown.OutputChunk) => moduleIds;

export const isOwnRead = (directory: string, file: string) =>
  file.startsWith(directory + path.sep) &&
  !path.relative(directory, file).split(path.sep).includes("routes") &&
  folders.findLayer(locate(file).dir, "async") === file;

export const reaches = (requested: readonly Demand[], keys: string[]) =>
  requested.some(overlaps.bind(undefined, keys));

export const overlaps = (keys: string[], demand: Demand) =>
  prefixOf(keys, demand) || prefixOf(demand, keys);

export const collect = (
  root: string,
  services: Service[],
  ancestors: string[],
  file: string,
  injected: Injected,
): string[] => {
  const key = `${file}:${JSON.stringify(injected)}`;

  if (ancestors.includes(key)) return [];

  const code = readFileSync(file, "utf8");
  const demands = demandsIn(code, file, injected);

  const clients = folders
    .listClients(root)
    .filter(readsClient.bind(undefined, demands));

  const names = servicesNamed(code, file, services, injected);

  return [
    ...clients.map(readIndex),
    ...services
      .filter(isNamed.bind(undefined, names))
      .flatMap(
        follow.bind(undefined, root, services, [...ancestors, key], demands),
      ),
  ];
};

export const readIndex = ({ index }: { index: string }) => index;

export const readsClient = (
  demands: Demand[],
  { folder }: { folder: string },
) => reaches(demands, ["clients", ...folder.split("/").map(folders.camelCase)]);

export const isNamed = (names: string[], service: Service) =>
  names.includes(pathOf(service));

export const follow = (
  root: string,
  services: Service[],
  ancestors: string[],
  demands: Demand[],
  service: Service,
) => {
  const keys = ["services", ...service.segments.map(folders.camelCase)];

  return readOperationNames(readFileSync(service.index, "utf8"), service.index)
    .filter(isRequested.bind(undefined, demands, keys))
    .flatMap(
      readOperation.bind(undefined, root, services, ancestors, service.index),
    );
};

export const isRequested = (demands: Demand[], keys: string[], name: string) =>
  reaches(demands, name === "default" ? keys : [...keys, name]);

export const readOperation = (
  root: string,
  services: Service[],
  ancestors: string[],
  file: string,
  name: string,
) => collect(root, services, ancestors, file, { name });

// shortcut: only static baseUrl values are supported, add metadata when clients need dynamic origins.
export const read = (
  checker: typescript.TypeChecker,
  node: typescript.Node,
): string[] => {
  if (
    (typescript.isPropertyAssignment(node) ||
      typescript.isShorthandPropertyAssignment(node)) &&
    node.name.getText() === "baseUrl"
  ) {
    const symbol = typescript.isShorthandPropertyAssignment(node)
      ? checker.getShorthandAssignmentValueSymbol(node)
      : undefined;

    const type = symbol
      ? checker.getTypeOfSymbolAtLocation(symbol, node)
      : checker.getTypeAtLocation(
          typescript.isPropertyAssignment(node) ? node.initializer : node.name,
        );

    const address = type.isStringLiteral() ? URL.parse(type.value) : null;

    return address && ["http:", "https:"].includes(address.protocol)
      ? [address.origin]
      : [];
  }

  return node.getChildren().flatMap(read.bind(undefined, checker));
};

export const readOrigins = (
  program: typescript.Program,
  checker: typescript.TypeChecker,
  file: string,
) => {
  const source = program.getSourceFile(file);

  return source ? read(checker, source) : [];
};

export const escape = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;");

export const preload = (base: string, html: string, file: string) => {
  const address = escape(
    `${base === "./" || base === "" ? "./" : base}${file}`,
  );

  return html.includes(`href="${address}"`) || html.includes(`src="${address}"`)
    ? []
    : [`<link rel="modulepreload" crossorigin href="${address}">`];
};

export const preconnect = (own: string | undefined, origin: string) =>
  origin === own
    ? []
    : [`<link rel="preconnect" crossorigin href="${escape(origin)}">`];

export function emit(
  this: Rolldown.PluginContext,
  source: string,
  _options: Rolldown.OutputOptions,
  bundle: Rolldown.OutputBundle,
) {
  const index = bundle["index.html"];

  if (index?.type !== "asset") return;

  const { base, root: directory, server } = this.environment.config;
  const root = path.resolve(directory, source);

  const plans = scanRoutes(root)
    .filter(isTop)
    .map(describe.bind(undefined, root));

  const chunks = Object.values(bundle).filter(isChunk);
  const services = folders.listServices(root);
  const files = folders.listClients(root).map(readIndex);

  const program = typescript.createProgram(files, {
    allowJs: true,
    module: typescript.ModuleKind.ESNext,
    moduleResolution: typescript.ModuleResolutionKind.Bundler,
    noLib: true,
    paths: { "@/*": [path.join(root, "*")] },
    types: [],
  });

  const checker = program.getTypeChecker();
  const html = String(index.source);
  const own = URL.parse(base)?.origin ?? URL.parse(server.origin ?? "")?.origin;

  for (const plan of plans) {
    const visited = new Set<string>();
    chunks
      .filter(matches.bind(undefined, plan))
      .map(readFileName)
      .forEach(visit.bind(undefined, bundle, visited));

    const reads = chunks
      .filter(isVisited.bind(undefined, visited))
      .flatMap(readModules)
      .filter(isOwnRead.bind(undefined, path.join(root, plan.route.folder)));

    const clients = [
      ...new Set(reads.flatMap(collectRead.bind(undefined, root, services))),
    ];

    const origins = [
      ...new Set(
        clients.flatMap(readOrigins.bind(undefined, program, checker)),
      ),
    ];

    const links = [
      ...[...visited].flatMap(preload.bind(undefined, base, html)),
      ...origins.flatMap(preconnect.bind(undefined, own)),
    ];

    const content = html.replace(
      "</head>",
      `<meta name="route" content="${plan.route.name.split("/")[0]}">\n${links.join("\n")}\n</head>`,
    );

    if (plan.route.name === "index") index.source = content;
    else {
      const fileName = `${plan.route.name}.html`;

      if (bundle[fileName])
        this.error(
          `${fileName}: framework:pages cannot emit a document for ${plan.route.folder} because the output already exists.`,
        );

      this.emitFile({
        fileName,
        source: content,
        type: "asset",
      });
    }
  }
}

export const collectRead = (root: string, services: Service[], file: string) =>
  collect(root, services, [], file, "default");

export const isVisited = (
  visited: Set<string>,
  { fileName }: Rolldown.OutputChunk,
) => visited.has(fileName);

export const generate = (root: string) =>
  function (
    this: Rolldown.PluginContext,
    options: Rolldown.OutputOptions,
    bundle: Rolldown.OutputBundle,
  ) {
    return emit.call(this, root, options, bundle);
  };

export default ({ root }: { root: string }): Plugin => ({
  apply: "build",
  generateBundle: { handler: generate(root), order: "post" },
  name: "framework:pages",
});
