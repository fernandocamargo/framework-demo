import cloudflare from "@cloudflare/oxlint-config";
import { defineConfig } from "oxlint";

export default defineConfig({
  ...cloudflare,
  categories: { ...cloudflare.categories, correctness: "error" },
  ignorePatterns: [
    ...(cloudflare.ignorePatterns ?? []),
    "tools/oxlint/anti-slop/**",
    "public/**",
  ],
  jsPlugins: [
    ...(cloudflare.jsPlugins ?? []),
    { name: "anti-slop", specifier: "./tools/oxlint/anti-slop/index.ts" },
    {
      name: "anti-slop-effect",
      specifier: "./tools/oxlint/anti-slop/effect/index.ts",
    },
  ],
  overrides: [
    ...(cloudflare.overrides ?? []),
    {
      files: ["framework/**/*", "src/**/*", "tools/**/*"],
      // types.ts reads layer types with typeof; type imports do not exist at runtime.
      rules: { "import/no-cycle": ["error", { ignoreTypes: true }] },
    },
    {
      files: ["framework/**/*", "src/**/*"],
      rules: { "import/no-relative-parent-imports": "error" },
    },
    {
      // Every folder that imports Effect.
      files: [
        "framework/microdata/**/*",
        "framework/plugin/**/*",
        "framework/runtime/**/*",
        "framework/shared/**/*",
        "framework/storybook/**/*",
        "framework/typescript/**/*",
        "src/clients/sdk/**/*",
      ],
      rules: {
        "anti-slop-effect/no-manual-effect-error-tag": "error",
        "anti-slop-effect/no-manual-tag-comparison": "error",
        "anti-slop-effect/no-manual-tagged-construction": "error",
        "anti-slop-effect/no-service-constructor-imports": "error",
        "anti-slop-effect/prefer-effect-match": "error",
      },
    },
    {
      // The framework typecheck runs these rules on the layers with their injected types.
      files: [
        "src/clients/**/index.ts",
        "src/components/**/{acl,activity,async,error,failure,handlers,i18n,placeholder,props,render,shortcuts,state,telemetry}.{ts,tsx}",
        "src/components/**/{acl,activity,async,error,failure,handlers,i18n,placeholder,props,render,shortcuts,state,telemetry}/index.{ts,tsx}",
        "src/services/**/index.ts",
        "src/store/slices/**/{index,reducers}.ts",
        "src/store/slices/**/reducers/index.ts",
      ],
      rules: {
        "typescript/no-unsafe-argument": "off",
        "typescript/no-unsafe-assignment": "off",
        "typescript/no-unsafe-call": "off",
        "typescript/no-unsafe-member-access": "off",
        "typescript/no-unsafe-return": "off",
      },
    },
    {
      // The compiler names anonymous layer exports for React Fast Refresh.
      files: [
        "src/components/**/{error,placeholder,render}.tsx",
        "src/components/**/{error,placeholder,render}/index.tsx",
      ],
      rules: { "react/display-name": "off" },
    },
    {
      // tsserver loads the compiler's CommonJS entrypoints with require.
      files: ["**/*.cjs"],
      rules: { "@typescript-eslint/no-require-imports": "off" },
    },
    {
      // node:test tracks the promises returned when registering tests.
      files: ["**/*.test.{cjs,mjs}"],
      rules: { "typescript/no-floating-promises": "off" },
    },
    {
      files: [
        "framework/**/write-*.{mjs,ts}",
        "framework/typescript/check.cjs",
        "perf/*.mjs",
      ],
      rules: { "no-console": "off" },
    },
    {
      // Keep development Web Vitals and the existing entrypoint scheduling.
      files: ["src/main.tsx"],
      rules: {
        "no-console": ["error", { allow: ["info"] }],
        "unicorn/prefer-top-level-await": "off",
      },
    },
    {
      // The startup status is a paragraph in the document.
      files: ["src/components/root/placeholder.tsx"],
      rules: { "jsx-a11y/prefer-tag-over-role": "off" },
    },
    {
      // Inspect exports at the framework's dynamic module boundaries.
      files: ["framework/runtime/i18n.ts", "framework/typescript/index.cjs"],
      rules: { "@nkzw/no-instanceof": "off" },
    },
    {
      // These tests exercise generated modules and dynamic service injection.
      files: [
        "framework/runtime/__tests__/compiled-folder.test.tsx",
        "framework/runtime/__tests__/constant-functions.test.ts",
      ],
      rules: { "typescript/no-unsafe-call": "off" },
    },
    {
      files: ["framework/runtime/__tests__/compiled-folder.test.tsx"],
      rules: {
        "import/no-namespace": "off",
        "typescript/no-implied-eval": "off",
      },
    },
    {
      // A test gives an operation only what its destructuring reads, as the framework's hooks do;
      // `make` is the one place that says so to the type checker.
      files: ["framework/runtime/testing.ts"],
      rules: { "typescript/no-unsafe-type-assertion": "off" },
    },
    {
      // Inline type queries keep these declarations ambient.
      files: ["framework/runtime/virtual.d.ts"],
      rules: { "typescript/consistent-type-imports": "off" },
    },
  ],
  rules: {
    ...cloudflare.rules,
    // Keep the existing array notation, single-line guards, and local helpers.
    "@typescript-eslint/array-type": "off",
    "anti-slop/no-module-mocking": "error",
    "anti-slop/no-runtime-typeof": ["error", { allowInTypeGuards: true }],
    "anti-slop/no-shape-in-symbol-names": "error",
    "anti-slop/no-unknown-parameters": "error",
    "anti-slop/require-readable-spacing": "error",
    "anti-slop/require-safety-comment-for-type-assertion": "error",
    curly: "off",
    "oxc/no-accumulating-spread": "error",
    // React owns hook diagnostics in ESLint, including the transforms check.
    "react/error-boundaries": "off",
    "react/exhaustive-deps": "off",
    "react/globals": "off",
    "react/immutability": "off",
    "react/incompatible-library": "off",
    // The form compiler removes this native-control marker before React receives the props.
    "react/no-unknown-property": ["error", { ignore: ["field"] }],
    "react/preserve-manual-memoization": "off",
    "react/purity": "off",
    "react/refs": "off",
    "react/rules-of-hooks": "off",
    "react/set-state-in-effect": "off",
    "react/set-state-in-render": "off",
    "react/static-components": "off",
    "react/unsupported-syntax": "off",
    "react/use-memo": "off",
    // ESLint also checks explicit any in tests, which the preset exempts.
    "typescript/no-explicit-any": "off",
    "unicorn/catch-error-name": ["error", { ignore: ["^cause$"] }],
    "unicorn/consistent-function-scoping": "off",
  },
});
