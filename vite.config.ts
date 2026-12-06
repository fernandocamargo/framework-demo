import babel from "@rolldown/plugin-babel";
import { storybookTest } from "@storybook/addon-vitest/vitest-plugin";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import { playwright } from "@vitest/browser-playwright";
import path from "node:path";
import type { Rolldown } from "vite";
import { defineConfig } from "vitest/config";

import core from "./framework/plugin/core.ts";
import framework from "./framework/plugin/index.ts";

const runtime = path.resolve(import.meta.dirname, "framework/runtime/index.ts");

export function copy(
  this: Rolldown.PluginContext,
  _options: Rolldown.OutputOptions,
  bundle: Rolldown.OutputBundle,
) {
  const index = bundle["index.html"];

  if (index?.type !== "asset") return;

  if (bundle["404.html"])
    this.error(
      "404.html: framework:pages and stockroom:pages-fallback both emit this file.",
    );

  this.emitFile({ fileName: "404.html", source: index.source, type: "asset" });
}

export default defineConfig({
  // GitHub Pages serves the app under the repository's name; the workflow sets it.
  base: process.env.BASE_PATH ?? "/",
  // The large libraries in chunks of their own, beside the entry, so the browser loads them in
  // parallel with it (Rolldown's code-splitting groups, measured against the single entry).
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: "mqtt", priority: 3, test: /node_modules[\\/]mqtt/ },
            {
              name: "i18n",
              priority: 2,
              test: /node_modules[\\/](@formatjs|intl-messageformat|react-intl)/,
            },
            // The clients' configuration and everything it imports, as the checkpoint's bundle had it.
            { name: "config", priority: 1, test: /virtual:framework\/config/ },
          ],
        },
      },
    },
  },
  devtools: { apply: "serve" },
  plugins: [
    // Before the framework: the environment, the session and the clients, and the markers that reach them.
    core({ root: "src", runtime }),
    framework({ root: "src", runtime }),
    react(),
    // React Compiler, through Babel: the documented route for @vitejs/plugin-react 6.
    babel({ presets: [reactCompilerPreset()] }),
    {
      apply: "build",
      generateBundle: { handler: copy, order: "post" },
      name: "stockroom:pages-fallback",
    },
    {
      apply: "build",
      config: () => ({
        resolve: {
          alias: [
            {
              find: /^@formatjs\/icu-messageformat-parser$/,
              replacement: "@formatjs/icu-messageformat-parser/no-parser.js",
            },
          ],
        },
      }),
      // Stockroom's production messages come from compiled folders.
      name: "stockroom:compiled-icu",
    },
  ],
  preview: { port: 5181, strictPort: true },
  resolve: {
    alias: [
      {
        find: "framework/testing",
        replacement: path.resolve(
          import.meta.dirname,
          "framework/runtime/testing.ts",
        ),
      },
      { find: "framework", replacement: runtime },
    ],
  },
  server: { port: 5180, strictPort: true },
  test: {
    projects: [
      {
        extends: true,
        test: {
          environment: "jsdom",
          globals: true,
          include: [
            "src/**/*.test.{ts,tsx}",
            "framework/runtime/__tests__/*.test.{ts,tsx}",
            "framework/microdata/*.test.ts",
            "perf/*.test.jsx",
          ],
          name: "unit",
          setupFiles: ["framework/runtime/__tests__/setup.ts"],
        },
      },
      {
        extends: true,
        optimizeDeps: {
          entries: [".cache/framework/stories/**/*.stories.tsx"],
        },
        plugins: [storybookTest({ configDir: "framework/storybook/config" })],
        test: {
          browser: {
            enabled: true,
            headless: true,
            instances: [
              { browser: "chromium" },
              { browser: "firefox" },
              { browser: "webkit" },
            ],
            provider: playwright(),
          },
          name: "storybook",
          setupFiles: ["framework/storybook/setup.ts"],
        },
      },
    ],
  },
});
