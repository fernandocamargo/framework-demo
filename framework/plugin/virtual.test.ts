import assert from "node:assert/strict";
import path from "node:path";
import test from "node:test";
import { build } from "vite";
import type { Rolldown } from "vite";

import core from "./core.ts";
import framework from "./index.ts";

export const identifiers: string[] = [];

// Vite owns these two modules. The framework creates no virtual modules.
export const VITE_MODULES = [
  "\0vite/modulepreload-polyfill.js",
  "\0vite/preload-helper.js",
];

export const ALLOWED: string[] = [];

export function collect(this: Pick<Rolldown.PluginContext, "getModuleIds">) {
  identifiers.push(...this.getModuleIds());
}

export const isVirtual = (identifier: string) =>
  (identifier.startsWith("\0") || identifier.startsWith("virtual:")) &&
  !VITE_MODULES.includes(identifier);

export const isStage = (identifier: string) =>
  /\/stage(?:\/index)?\.[jt]sx?(?:\?|$)/.test(identifier);

export const classify = (identifier: string) =>
  isVirtual(identifier) ? [identifier.replace(/^\0/, "")] : [];

// Both guards inspect one application build.
export const root = path.resolve(import.meta.dirname, "../..");
export const runtime = path.join(root, "framework/runtime/index.ts");

export const result = await build({
  base: "/repository/",
  build: { minify: false, reportCompressedSize: false, write: false },
  configFile: false,
  logLevel: "silent",
  plugins: [
    core({ root: path.join(root, "src"), runtime }),
    framework({ cwd: root, root: "src", runtime }),
    { buildEnd: collect, name: "collect-resolved-modules" },
  ],
  resolve: { alias: { framework: runtime } },
  root,
});

export const verify = () => {
  assert.equal(identifiers.some(isStage), false, "stages stay outside the app");

  for (const identifier of identifiers)
    assert.doesNotMatch(
      identifier,
      /\/fixtures\.[jt]s$|\/helpers\/examples\.[jt]s$/,
    );
  assert.deepEqual(
    [...new Set(identifiers.flatMap(classify))].sort(),
    ALLOWED,
    "the framework creates no virtual modules beyond those owned by Vite",
  );
};

await test(
  "the framework creates no virtual modules beyond those owned by Vite",
  verify,
);

export const isChunk = (
  output: Rolldown.OutputAsset | Rolldown.OutputChunk,
): output is Rolldown.OutputChunk => output.type === "chunk";

export const hasModule = (
  suffix: string,
  { moduleIds }: Rolldown.OutputChunk,
) => moduleIds.some(endsWith.bind(undefined, suffix));

export const endsWith = (suffix: string, value: string) =>
  value.endsWith(suffix);

export const matches = (
  fileName: string,
  chunk: Pick<Rolldown.OutputChunk, "fileName">,
) => chunk.fileName === fileName;

export const visit = (
  chunks: Rolldown.OutputChunk[],
  visited: Set<string>,
  fileName: string,
) => {
  if (visited.has(fileName)) return;

  const chunk = chunks.find(matches.bind(undefined, fileName));

  if (!chunk) throw new Error(`Missing build chunk: ${fileName}`);

  visited.add(fileName);
  chunk.imports.forEach(visit.bind(undefined, chunks, visited));
};

export const isHotkeys = (file: string) =>
  /\/node_modules\/@tanstack\/(?:react-)?hotkeys\//.test(file);

export const hasHotkeys = ({ moduleIds }: Rolldown.OutputChunk) =>
  moduleIds.some(isHotkeys);

export const verifyDeferred = () => {
  assert.ok(!Array.isArray(result) && "output" in result);
  const chunks = result.output.filter(isChunk);

  const report = chunks.find(hasModule.bind(undefined, "/report/render.tsx"));

  const parser = chunks.find(
    hasModule.bind(undefined, "/papaparse/papaparse.min.js"),
  );

  if (!report || !parser)
    throw new Error("Report or Papa Parse is missing from the build");

  const initial = new Set<string>();
  visit(chunks, initial, report.fileName);

  for (const chunk of chunks) {
    if (chunk.isEntry) visit(chunks, initial, chunk.fileName);
  }

  for (const chunk of chunks) {
    if (initial.has(chunk.fileName))
      assert.equal(
        hasHotkeys(chunk),
        false,
        `${chunk.fileName} loads hotkeys at startup`,
      );
  }

  assert.ok(chunks.some(hasHotkeys), "hotkeys remain in deferred chunks");
  assert.equal(initial.has(parser.fileName), false);
  assert.ok(report.dynamicImports.includes(parser.fileName));
};

await test(
  "the first Report load excludes Papa Parse and hotkeys and exposes dynamic imports",
  verifyDeferred,
);

export const readHtml = (name: string) => {
  assert.ok(!Array.isArray(result) && "output" in result);
  const asset = result.output.find(matches.bind(undefined, name));
  assert.ok(asset?.type === "asset", `${name} exists`);

  return String(asset.source);
};

export const verifyPages = () => {
  assert.ok(!Array.isArray(result) && "output" in result);
  const chunks = result.output.filter(isChunk);
  const report = chunks.find(hasModule.bind(undefined, "/report/render.tsx"));

  const stockLoader = chunks.find(
    hasModule.bind(undefined, "/routes/components/app/routes/stock/loader.js"),
  );

  assert.ok(report);
  assert.ok(stockLoader);

  const initial = new Set<string>();
  visit(chunks, initial, report.fileName);
  const html = readHtml("report.html");
  const stock = readHtml("stock.html");

  for (const file of initial) {
    if (chunks.find(matches.bind(undefined, file))?.isEntry) continue;
    assert.ok(html.includes(`href="/repository/${file}"`), file);
  }

  assert.equal((html.match(/rel="preconnect"/g) ?? []).length, 2);
  assert.ok(
    html.includes(
      'rel="preconnect" crossorigin href="https://api.frankfurter.dev"',
    ),
  );
  assert.ok(
    html.includes(
      'rel="preconnect" crossorigin href="https://countries.trevorblades.com"',
    ),
  );
  assert.ok(stock.includes(`href="/repository/${stockLoader.fileName}"`));
  assert.ok(!stock.includes(`href="/repository/${report.fileName}"`));
  assert.ok(!stock.includes('rel="preconnect"'));
  const indexHtml = readHtml("index.html");
  assert.ok(indexHtml.includes(`href="/repository/${report.fileName}"`));
  assert.ok(
    indexHtml.includes(
      'rel="preconnect" crossorigin href="https://api.frankfurter.dev"',
    ),
  );
  assert.ok(
    indexHtml.includes(
      'rel="preconnect" crossorigin href="https://countries.trevorblades.com"',
    ),
  );
  assert.ok(!html.includes("https://www.seismicportal.eu"));
};

await test(
  "route HTML preloads its own static chunk graph and only its read origins",
  verifyPages,
);
