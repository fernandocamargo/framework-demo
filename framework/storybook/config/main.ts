// Storybook for every component folder below src/components. Nobody writes a story: the framework
// writes one file per folder (framework/storybook/stories.ts), with the folder's files, what the
// framework knows of them, and a story per example and per state, and writes them again while
// Storybook runs, as folders and files come and go.

import type { StorybookConfig } from "@storybook/react-vite";
import { readFileSync } from "node:fs";
import path from "node:path";
import type { UserConfig } from "vite";

import { read } from "#framework/storybook/head.ts";
import {
  resolveStoriesOptions,
  storiesPlugin,
  writeStories,
} from "#framework/storybook/stories.ts";

import options from "./stories.ts";

export const stories = resolveStoriesOptions(options);

export const reset = read(
  readFileSync(
    path.resolve(import.meta.dirname, "../../../index.html"),
    "utf8",
  ),
);

export const previewHead = (head = "") => `${head}\n${reset}`;

export const configure = (config: UserConfig) => ({
  ...config,
  plugins: [...(config.plugins ?? []), storiesPlugin(stories)],
  root: process.cwd(),
});

writeStories(stories);

export default {
  addons: [
    "@storybook/addon-a11y",
    "@storybook/addon-docs",
    "@storybook/addon-vitest",
  ],
  framework: {
    name: "@storybook/react-vite",
    options: { builder: { viteConfigPath: path.resolve("vite.config.ts") } },
  },
  previewHead,
  stories: [
    {
      directory: path.relative(import.meta.dirname, stories.out),
      files: "**/*.{stories.tsx,mdx}",
    },
    "../router.stories.tsx",
    "../controls.stories.tsx",
  ],
  storySorts: [
    {
      method: "alphabetical",
      order: [
        "Workshop",
        ["Overview"],
        "Pages",
        [
          "index",
          "report",
          "observatory",
          "stock",
          "products",
          "orders",
          "*",
          "splat",
        ],
        "Shell",
        ["app", "root", "*"],
        "Components",
        "*",
      ],
    },
  ],
  viteFinal: configure,
} satisfies StorybookConfig;
