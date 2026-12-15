import {
  copyFileSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import path from "node:path";
import ts from "typescript";

const root = path.resolve(import.meta.dirname, "..");
const output = path.join(root, "packages/death-by-a-thousand-cuts/src/dist");

const sources = [
  "framework/cli/index.ts",
  "framework/cli/types.ts",
  "framework/microdata/check.ts",
  "framework/microdata/types.ts",
  "framework/microdata/vocabulary.json",
  "framework/plugin",
  "framework/runtime",
  "framework/shared",
  "framework/storybook",
  "framework/typescript/index.cjs",
  "framework/typescript/session.cjs",
  "framework/typescript/transform.cjs",
];

export const ship = (file: string) =>
  !/(?:^|\/)(?:__tests__|config|fixtures)(?:\/|$)/.test(file) &&
  !/\.(?:test|spec|stories|test\.helpers)\./.test(file) &&
  !/^(?:check-transforms|dead(?:-entries)?|parity(?:\.config)?|write-(?:stories|types))\.ts$/.test(
    file,
  ) &&
  /(?:^|\/)license$|\.(?:ts|tsx|cjs|mjs|json|css)$/.test(file);

export const stage = (source: string, target: string) => {
  mkdirSync(path.dirname(target), { recursive: true });
  copyFileSync(source, target);

  if (!source.endsWith(".ts") || source.endsWith(".d.ts")) return;

  const { outputText } = ts.transpileModule(readFileSync(source, "utf8"), {
    compilerOptions: {
      module: ts.ModuleKind.ESNext,
      rewriteRelativeImportExtensions: true,
      target: ts.ScriptTarget.ESNext,
      verbatimModuleSyntax: true,
    },
    fileName: source,
  });

  writeFileSync(
    target.replace(/\.ts$/, ".js"),
    outputText.replaceAll(/(from |import )"#framework\//g, '$1"#framework-js/'),
  );
};

export const stageTree = (source: string, target: string) => {
  for (const entry of readdirSync(source, {
    recursive: true,
    withFileTypes: true,
  })) {
    const file = path.join(entry.parentPath, entry.name);
    const relative = path.relative(source, file);

    if (entry.isFile() && ship(relative))
      stage(file, path.join(target, relative));
  }
};

rmSync(output, { force: true, recursive: true });

for (const source of sources) {
  const input = path.join(root, source);
  const target = path.join(output, source);

  if (ship(source)) stage(input, target);
  else stageTree(input, target);
}

stageTree(
  path.join(root, "tools/oxlint/anti-slop"),
  path.join(output, "oxlint"),
);
