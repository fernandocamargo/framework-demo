import babel from "@rolldown/plugin-babel";
import { sentryVitePlugin } from "@sentry/bundler-plugins/vite";
import type { SentryVitePluginOptions } from "@sentry/bundler-plugins/vite";
import { storybookTest } from "@storybook/addon-vitest/vitest-plugin";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import { playwright } from "@vitest/browser-playwright";
import path from "node:path";
import type { Rolldown } from "vite";
import { defineConfig } from "vitest/config";

import core from "./framework/plugin/core.ts";
import framework from "./framework/plugin/index.ts";

const runtime = path.resolve(import.meta.dirname, "framework/runtime/index.ts");

const INLINE_CSS_LIMIT = 4096;

export const sessionStorageKey = "stockroom-session";

export const matchesHref = (href: string, fileName: string) =>
  fileName.endsWith(".css") && href.endsWith(`/${fileName}`);

export const replaceStylesheet = (
  bundle: Rolldown.OutputBundle,
  removed: Set<string>,
  tag: string,
  href: string,
) => {
  const fileName = Object.keys(bundle).find(matchesHref.bind(undefined, href));
  const asset = fileName ? bundle[fileName] : undefined;

  if (!fileName || asset?.type !== "asset") return tag;

  const source = String(asset.source);

  if (Buffer.byteLength(source) > INLINE_CSS_LIMIT) return tag;

  removed.add(fileName);

  return `<style>${source}</style>`;
};

export function inlineStylesheets(
  this: Rolldown.PluginContext,
  _options: Rolldown.OutputOptions,
  bundle: Rolldown.OutputBundle,
) {
  const index = bundle["index.html"];

  if (index?.type !== "asset") return;

  const removed = new Set<string>();

  index.source = String(index.source).replaceAll(
    /<link\s+rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/gu,
    replaceStylesheet.bind(undefined, bundle, removed),
  );

  for (const fileName of removed) {
    Reflect.deleteProperty(bundle, fileName);

    for (const item of Object.values(bundle))
      if (item.type === "chunk")
        item.viteMetadata?.importedCss.delete(fileName);
  }
}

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

export const createSentryPlugin = () => {
  const authToken = process.env.SENTRY_AUTH_TOKEN;
  const release = process.env.SENTRY_RELEASE;

  const options: SentryVitePluginOptions = {
    authToken,
    disable: !authToken,
    org: "everything-dies",
    project: "stockroom",
    telemetry: false,
  };

  if (release) options.release = { name: release };

  return sentryVitePlugin(options);
};

export default defineConfig({
  // GitHub Pages serves the app under the repository's name; the workflow sets it.
  base: process.env.BASE_PATH ?? "/",
  // Cohesive code-splitting groups: keep heavy route-only libraries separate while consolidating
  // always-loaded core runtime and vendor modules to maximize gzip sharing and cut HTTP/2 streams.
  build: {
    modulePreload: { polyfill: false },
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: "mqtt", priority: 5, test: /node_modules[\\/]mqtt/ },
            {
              name: "core",
              priority: 2,
              test: /(?:node_modules[\\/](?:(?:react|react-dom|scheduler|react-router|@tanstack[\\/]react-query|@reduxjs[\\/]toolkit|immer|react-redux|redux|redux-persist|@formatjs|intl-messageformat|react-intl|react-error-boundary|reselect|use-sync-external-store|clsx)[\\/]|@tanstack[\\/]query-core[\\/]build[\\/]modern[\\/](?!infiniteQueryBehavior|streamedQuery|mutationObserver|mutation\b)|react-stately[\\/]dist[\\/]private[\\/]toast[\\/]useToastState\.mjs$|react-aria[\\/]dist[\\/]private[\\/]i18n[\\/](?:I18nProvider|useDefaultLocale|utils)\.mjs$)|framework[\\/]runtime[\\/](?:activity-bus|activity-hook|activity-listener|activity-view|boundary|clients|commands|constants|deferred|errors|failure|failure-listener|handler-guard|i18n|index|interim|loader|message-folder|platform|popover|prefetch|queries|render-cycles|route|session|shortcut-scope|skins|style|telemetry-bus|telemetry-scope|telemetry-sensors|toasts|transition|ui)\.[jt]sx?$|src[\\/](?:helpers[\\/]http[\\/](?:index|error)\.ts$|store[\\/]slices[\\/]lab[\\/]helpers[\\/]session\.ts$|services[\\/]auth[\\/]))/,
            },
          ],
        },
      },
    },
  },
  define: {
    "import.meta.env.FRAMEWORK_SESSION_DEVTOOLS_NAME":
      JSON.stringify("Stockroom session"),
    "import.meta.env.FRAMEWORK_SESSION_STORAGE_KEY":
      JSON.stringify(sessionStorageKey),
  },
  devtools: { apply: "serve" },
  plugins: [
    {
      enforce: "pre",
      name: "stockroom:stable-fonts",
      transform(source, id) {
        if (id.endsWith("/@fontsource-variable/inter/index.css"))
          return source.replaceAll(
            "font-display: swap",
            "font-display: optional",
          );
      },
    },
    {
      apply: "build",
      enforce: "post",
      generateBundle: inlineStylesheets,
      name: "stockroom:inline-fonts",
    },
    // Before the framework: the environment, the session and the clients, and the markers that reach them.
    core({ root: "src", runtime, sessionStorageKey }),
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
    // After all other plugins so hidden source maps reflect the final bundle and stay out of dist/.
    createSentryPlugin(),
  ],
  preview: { port: 5181, strictPort: true },
  resolve: {
    alias: [
      {
        find: "framework/flags",
        replacement: path.resolve(
          import.meta.dirname,
          "framework/runtime/snapshot-flags.ts",
        ),
      },
      {
        find: "framework/session",
        replacement: path.resolve(
          import.meta.dirname,
          "framework/runtime/session.ts",
        ),
      },
      {
        find: "framework/testing",
        replacement: path.resolve(
          import.meta.dirname,
          "framework/runtime/testing.ts",
        ),
      },
      {
        find: "framework/ui",
        replacement: path.resolve(
          import.meta.dirname,
          "framework/runtime/ui.ts",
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
          include: ["papaparse"],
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
            // Reduced motion lets View Transitions settle before Vitest removes a story iframe,
            // preventing Chromium's headless shell from crashing on mid-transition iframe teardown.
            provider: playwright({
              contextOptions: { reducedMotion: "reduce" },
            }),
          },
          name: "storybook",
          setupFiles: ["framework/storybook/setup.ts"],
        },
      },
    ],
  },
});
