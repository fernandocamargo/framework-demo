// ESLint orders the code; oxfmt lays it out (.oxfmtrc.json). Both run on save in VS Code
// (.vscode/settings.json) and in `npm run check`.
//
// - Imports come in three groups, a blank line between them: absolute external (Node's and the
//   packages'), absolute internal (`framework` and `@/…`), and relative.
// - Everything else whose order means nothing is sorted, in natural order: object keys,
//   destructuring, named imports and exports, types, union members, switch cases.
// - JSX props are alphabetical within three groups: matching bindings, other valued props,
//   and bare flags. Spreads and conditionals split the sortable groups.
// - Order that means something is kept: a chart's states (the first one is where it starts), a
//   component's keys (listed as declared), an object under a comment that says its order matters,
//   the statements of a file, Maps and Sets.
import boundaries from "eslint-plugin-boundaries";
import perfectionist from "eslint-plugin-perfectionist";
import reactHooks from "eslint-plugin-react-hooks";
import { defineConfig } from "eslint/config";
import tseslint from "typescript-eslint";

import noForbiddenHooks from "./framework/shared/no-forbidden-hooks.mjs";
import destructureLayerInputs from "./tools/eslint/destructure-layer-inputs.mjs";
import exportModuleDeclarations from "./tools/eslint/export-module-declarations.mjs";
import noDefaultExportInNamedLayers from "./tools/eslint/no-default-export-in-named-layers.mjs";
import noDirectCssImport from "./tools/eslint/no-direct-css-import.mjs";
import noI18nInProps from "./tools/eslint/no-i18n-in-props.mjs";
import nonemptyMapContainer from "./tools/eslint/nonempty-map-container.mjs";
import serviceOperations from "./tools/eslint/service-operations.mjs";
import sortJsxProps from "./tools/eslint/sort-jsx-props.mjs";
import typesInTypesFile from "./tools/eslint/types-in-types-file.mjs";

const ORDER_MATTERS = { flags: "i", pattern: "order matters" };

// A chart's states, by their shape: an object whose values hold a state's keys (`on`, `entry`, …).
// A chart file's default export is one, and so is any `states`. The first is where it starts.
const STATES =
  "ObjectExpression:has(> Property:has(> ObjectExpression:has(> Property[key.name=/^(after|always|entry|exit|initial|invoke|on|states)$/])))";

// Effect's modules name their constructors with a capital, as React names components:
// `Schema.Struct(…)`, `Data.TaggedError(…)` and `Context.Tag(…)` are calls, not components.
const DIRECT_COMPONENT_CALLS = [
  {
    message: "Render React components with JSX.",
    selector:
      "CallExpression[callee.type='Identifier'][callee.name=/^(?!(?:Boolean|Error|Number|Object|String|Symbol)$)[A-Z]/]",
  },
  {
    message: "Render React components with JSX.",
    selector:
      "CallExpression[callee.type='MemberExpression'][callee.computed=false][callee.property.type='Identifier'][callee.property.name=/^(?!(?:Boolean|Error|Number|Object|String|Symbol)$)[A-Z]/]:not([callee.object.name=/^(?:Context|Data|Schema)$/])",
  },
];

const CREATE_ELEMENT_OUTSIDE_TS = {
  message: "Use createElement only in .ts files. Use JSX to render components.",
  selector:
    "Identifier[name='createElement'], Literal[value='createElement']:matches(MemberExpression > .property, Property > .key, ImportSpecifier > .imported, ExportSpecifier > .local)",
};

// No inline functions (code style): a call or a `new` takes a named function, declared and exported
// on its own. The rule covers the framework and the app. Tests and stories are outside it, and so is
// the microdata check, a Node script that walks a parsed page.
const INLINE_CALLBACKS = {
  message: "No inline functions: pass a named function (code style).",
  selector:
    ":matches(CallExpression, NewExpression) > :matches(ArrowFunctionExpression, FunctionExpression)",
};

const INLINE_CALLBACKS_OUTSIDE = [
  "**/*.test.*",
  "**/__tests__/**",
  "**/*.stories.*",
  "framework/microdata/check.ts",
];

// Objects whose order means something keep it; `kept` adds more of them.
const sortObjects = (...kept) => [
  "error",
  ...kept.map((matchesAstSelector) => ({
    type: "unsorted",
    useConfigurationIf: { matchesAstSelector },
  })),
  {
    type: "unsorted",
    useConfigurationIf: { declarationCommentMatchesPattern: ORDER_MATTERS },
  },
  { type: "unsorted", useConfigurationIf: { matchesAstSelector: STATES } },
  { type: "natural" },
];

export default defineConfig([
  {
    ignores: [
      "dist/",
      "packages/death-by-a-thousand-cuts/src/dist/",
      "storybook-static/",
      "framework-stories/",
      ".framework-types/",
      "test-results/",
      "playwright-report/",
      "perf/dist/",
      "perf/out/",
      "public/",
      // Vendored, with its own upstream (tools/oxlint/anti-slop/upstream.md); Oxlint loads it.
      "tools/oxlint/anti-slop/",
    ],
  },
  {
    files: ["**/*.{js,mjs,cjs,jsx,ts,mts,cts,tsx}"],
    languageOptions: {
      globals: { self: "readonly", window: "readonly" },
      parser: tseslint.parser,
      sourceType: "module",
    },
    linterOptions: {
      noInlineConfig: true,
      reportUnusedDisableDirectives: "error",
    },
    plugins: {
      framework: {
        rules: {
          "destructure-layer-inputs": destructureLayerInputs,
          "export-module-declarations": exportModuleDeclarations,
          "no-default-export-in-named-layers": noDefaultExportInNamedLayers,
          "no-direct-css-import": noDirectCssImport,
          "no-forbidden-hooks": noForbiddenHooks,
          "no-i18n-in-props": noI18nInProps,
          "nonempty-map-container": nonemptyMapContainer,
          "service-operations": serviceOperations,
          "sort-jsx-props": sortJsxProps,
          "types-in-types-file": typesInTypesFile,
        },
      },
      perfectionist,
    },
    rules: {
      ...perfectionist.configs["recommended-natural"].rules,
      "framework/no-direct-css-import": "error",
      "framework/no-forbidden-hooks": "error",
      "framework/sort-jsx-props": "error",
      "no-restricted-globals": [
        "error",
        {
          checkGlobalObject: true,
          globalObjects: ["self", "window"],
          globals: ["FinalizationRegistry", "WeakMap", "WeakRef", "WeakSet"],
        },
      ],
      "perfectionist/sort-imports": [
        "error",
        {
          groups: [
            ["builtin", "external"],
            "internal",
            ["parent", "sibling", "index"],
            "unknown",
          ],
          internalPattern: ["^framework(/.*)?$", "^@/.+", "^#framework/.+"],
          newlinesBetween: 1,
          newlinesInside: 0,
          type: "natural",
        },
      ],
      "perfectionist/sort-jsx-props": "off",
      "perfectionist/sort-maps": "off",
      "perfectionist/sort-modules": "off",
      "perfectionist/sort-objects": sortObjects(),
      "perfectionist/sort-sets": "off",
    },
  },
  {
    files: ["**/*.{cjs,cts}"],
    languageOptions: { sourceType: "commonjs" },
  },
  {
    files: ["src/components/app/**/*.{cjs,cts,js,jsx,mjs,mts,ts,tsx}"],
    ignores: ["**/*.{test,spec,stories}.*", "**/__tests__/**"],
    plugins: { boundaries },
    rules: {
      "boundaries/dependencies": [
        "error",
        {
          checkInternals: true,
          default: "disallow",
          policies: [
            {
              allow: [
                {
                  dependency: {
                    relationship: { to: ["internal", "child", "descendant"] },
                  },
                },
                {
                  dependency: {
                    relationship: { to: ["parent", "ancestor"] },
                  },
                  to: {
                    element: {
                      fileInternalPath: [
                        "helpers/**",
                        "types.ts",
                        "constants.ts",
                      ],
                    },
                  },
                },
              ],
            },
          ],
        },
      ],
    },
    settings: {
      "boundaries/elements": [
        { pattern: ["components/*", "routes/*"], type: "component" },
      ],
      // An import of a component folder resolves to the declaration the plugin generates for it.
      // This rule checks the files inside folders, not the folders' entries.
      "boundaries/ignore": [".framework-types/**"],
      // The app's tsconfig resolves the @/ alias for the boundaries plugin.
      "import/resolver": { typescript: { project: "tsconfig.json" } },
    },
  },
  // A folder's type declarations live in its types.ts, as the folder model says.
  {
    files: ["{src,framework,tools}/**/*.{js,mjs,cjs,jsx,ts,mts,cts,tsx}"],
    ignores: [
      "**/*.test.*",
      "**/*.spec.*",
      "**/__tests__/**",
      "**/*.stories.*",
      "**/e2e/**",
    ],
    rules: { "framework/types-in-types-file": "error" },
  },
  // Keep explicit any forbidden in tests as well as application code.
  {
    files: ["**/*.{ts,mts,cts,tsx}"],
    plugins: { "@typescript-eslint": tseslint.plugin },
    rules: {
      "@typescript-eslint/no-explicit-any": "error",
    },
  },
  // React's own rules, the ones React Compiler checks among them (`refs`, `immutability`, …), over
  // the framework and the app. All are errors.
  {
    files: ["{framework,src}/**/*.{cjs,cts,js,jsx,mjs,mts,ts,tsx}"],
    plugins: { "react-hooks": reactHooks },
    rules: {
      "no-restricted-syntax": ["error", ...DIRECT_COMPONENT_CALLS],
      ...Object.fromEntries(
        Object.keys(reactHooks.configs["recommended-latest"].rules).map(
          (rule) => [rule, "error"],
        ),
      ),
    },
  },
  {
    files: ["{framework,src}/**/*.{cjs,cts,js,jsx,mjs,mts,ts,tsx}"],
    rules: { "framework/export-module-declarations": "error" },
  },
  {
    files: ["**/*.{cjs,cts,js,jsx,mjs,mts,tsx}"],
    rules: {
      "no-restricted-syntax": ["error", CREATE_ELEMENT_OUTSIDE_TS],
    },
  },
  {
    files: [
      "{framework,src}/**/*.{cjs,cts,js,jsx,mjs,mts,tsx}",
      "**/*.{jsx,tsx}",
    ],
    rules: {
      "no-restricted-syntax": [
        "error",
        ...DIRECT_COMPONENT_CALLS,
        CREATE_ELEMENT_OUTSIDE_TS,
      ],
    },
  },
  // The same selectors as above, with the inline-function rule: a later block replaces the list.
  {
    files: ["{framework,src}/**/*.ts"],
    ignores: INLINE_CALLBACKS_OUTSIDE,
    rules: {
      "no-restricted-syntax": [
        "error",
        ...DIRECT_COMPONENT_CALLS,
        INLINE_CALLBACKS,
      ],
    },
  },
  {
    files: ["{framework,src}/**/*.{cjs,cts,js,jsx,mjs,mts,tsx}"],
    ignores: INLINE_CALLBACKS_OUTSIDE,
    rules: {
      "no-restricted-syntax": [
        "error",
        ...DIRECT_COMPONENT_CALLS,
        CREATE_ELEMENT_OUTSIDE_TS,
        INLINE_CALLBACKS,
      ],
    },
  },
  {
    files: ["**/*.{jsx,tsx}"],
    rules: { "framework/nonempty-map-container": "error" },
  },
  {
    files: [
      "src/components/**/{render,stage,props,handlers,shortcuts,state,placeholder,error,async,acl,activity,failure,telemetry}.{js,jsx,ts,tsx,mjs,mts,cjs,cts}",
      "src/components/**/{render,stage,props,handlers,shortcuts,state,placeholder,error,async,acl,activity,failure,telemetry}/index.{js,jsx,ts,tsx,mjs,mts,cjs,cts}",
      "src/{services,clients}/**/index.{js,jsx,ts,tsx,mjs,mts,cjs,cts}",
    ],
    rules: { "framework/destructure-layer-inputs": "error" },
  },
  {
    files: [
      "src/**/handlers.ts",
      "src/**/telemetry.ts",
      "src/**/helpers/**/*.{ts,tsx}",
      "src/services/**/*.{ts,tsx}",
    ],
    ignores: ["**/mocks.ts", "**/*.test.*"],
    rules: { "framework/no-default-export-in-named-layers": "error" },
  },
  {
    files: ["src/**/services/**/index.{js,jsx,ts,tsx,mjs,mts,cjs,cts}"],
    ignores: ["src/**/services/**/helpers/**"],
    rules: { "framework/service-operations": "error" },
  },
  {
    files: [
      "**/components/**/props.{js,jsx,ts,tsx,mjs,mts,cjs,cts}",
      "**/components/**/props/index.{js,jsx,ts,tsx,mjs,mts,cjs,cts}",
    ],
    rules: { "framework/no-i18n-in-props": "error" },
  },
  // Consumer UI behavior is verified in real browsers (e2e/ and Storybook), while src/ unit tests
  // stay pure (statecharts, schemas, helpers, services, clients) with zero jsdom React mounting.
  {
    files: ["src/**/*.{js,mjs,cjs,jsx,ts,mts,cts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          paths: [
            {
              message:
                "Do not mount React components in jsdom under src/. Verify UI behavior in e2e/ (or Storybook) and keep src/ tests pure.",
              name: "@testing-library/react",
            },
          ],
        },
      ],
    },
  },
]);
