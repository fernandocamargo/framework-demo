import type { KnipConfig } from "knip";
import path from "node:path";

import folders from "#framework/shared/folders.cjs";

export const relativize = (file: string) =>
  folders.posix(path.relative(process.cwd(), file));

export const discover = (directory: string) => [
  ...[...folders.LAYER_NAMES, "mocks", "style", "types"].flatMap(
    discoverLayer.bind(undefined, directory),
  ),
  ...folders.listSkins(directory).flatMap(discoverSkin),
  ...folders.listForms(directory).flatMap(discoverForm),
];

export const discoverLayer = (directory: string, name: string) => {
  const file = folders.findLayer(directory, name);

  return file ? [relativize(file)] : [];
};

export const discoverSource = (names: string[], source: { index: string }) => [
  relativize(source.index),
  ...names.flatMap(discoverLayer.bind(undefined, path.dirname(source.index))),
];

export const discoverSkin = (
  skin: ReturnType<typeof folders.listSkins>[number],
) => (skin.file ? [relativize(skin.file)] : []);

export const discoverForm = (
  form: ReturnType<typeof folders.listForms>[number],
) => [relativize(form.defaults), relativize(form.schema)];

export const resolve = (directory: string): [string, string[]] => [
  `@/${folders.componentPath(path.resolve("src"), directory)}`,
  [relativize(folders.findLayer(directory, "render") ?? directory)],
];

// Convention entries are loaded by path. Knip's plugins supply tool and test entries.
export const demo = {
  entry: [
    "src/main.tsx",
    "src/environment.ts",
    ...discoverLayer(path.resolve("src/environment"), "types"),
    ...folders.listComponentFolders(path.resolve("src")).flatMap(discover),
    ...discoverLayer(path.resolve("src/components/root"), "config"),
    ...folders
      .listClients(path.resolve("src"))
      .flatMap(discoverSource.bind(undefined, ["mocks"])),
    ...folders
      .listServices(path.resolve("src"))
      .flatMap(discoverSource.bind(undefined, ["mocks", "writes"])),
    "src/observers/*/index.ts",
    "src/store/slices/**",
    // Knip loads the report adapter by its command-line path.
    "framework/cli/knip.ts",
    "tools/stage-package.ts",
    "framework/runtime/*.{ts,tsx}",
    "framework/typescript/index.cjs",
  ],
  // The code style exports every function, including functions used only in their own file.
  // Exports unused by every file, including their own, remain findings.
  ignoreExportsUsedInFile: true,
  paths: {
    "#environment": [".framework-types/environment.d.ts"],
    ...Object.fromEntries(
      folders.listComponentFolders(path.resolve("src")).map(resolve),
    ),
  },
  playwright: true,
  project: ["**/*.{js,jsx,cjs,mjs,ts,tsx,mts,cts}"],
  // The workshop's configuration lives in the framework, not in `.storybook/`.
  storybook: {
    config: ["framework/storybook/config/main.ts"],
    entry: [
      "framework/storybook/config/{manager,preview}.{ts,tsx}",
      "framework/storybook/*.stories.tsx",
    ],
  },
  vite: true,
  vitest: true,
} satisfies KnipConfig;

export default {
  ignoreExportsUsedInFile: true,
  workspaces: {
    ".": demo,
    "packages/*": { entry: ["bin/*.js", "src/*.{js,cjs,d.ts,d.cts}"] },
    "packages/death-by-a-thousand-cuts": {
      entry: ["bin/*.js", "src/*.{js,cjs,d.ts,d.cts}"],
      // The dependency graph behind these shims is staged by prepack.
      ignoreIssues: { "package.json": ["dependencies", "subpaths"] },
    },
  },
} satisfies KnipConfig;
