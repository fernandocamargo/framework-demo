---
name: effect
description: Review and test code with imports from effect. Use the installed Effect version to select APIs and tests.
---

# Effect workflow

1. Read `node_modules/effect/AGENTS.md` before you change Effect code. Use installed Effect 4.2.0 and `node_modules/effect/src` as the API authority. Find each exact symbol in the installed source before you use that API. Check its signature and implementation. Use the [official skills](https://github.com/Effect-TS/skills/tree/155c50c911f9c99c294ef8a4461981c5bbe6453e/skills) for applicable guidance. Use migration guidance only for a requested migration.
2. Preserve the existing compiler and tooling boundaries. Read [effect.ts](https://github.com/everything-dies/death-by-a-thousand-cuts/blob/v0.1.1/framework/shared/effect.ts) for synchronous execution requirements. Keep synchronous entry points synchronous. Read [index.ts](https://github.com/everything-dies/death-by-a-thousand-cuts/blob/v0.1.1/framework/plugin/index.ts) for watcher ownership. Assign each listener and fiber to its actual lifetime. Use the installed guide for typed recovery, Schema boundaries, scopes, and service test doubles.
3. Keep React, React Router, TanStack Query, and XState as their current owners. Use Effect UI examples as references for behavior when applicable. Do not introduce a second renderer or query cache. Test dismissal, navigation, restore, and form validation through the existing owners.
4. Choose a runtime test when values, errors, cancellation, or resource release can regress. Choose a type test when inferred types, displayed types, or diagnostics form the contract. Use both when the change affects both contracts. Use existing test fixtures and compiler checks.
5. Write examples as TypeScript that the repository checks. Use one authored folder as the source for a framework example. Run `npm run framework:explain -- <folder>` against that folder. Check the output and diagnostics against the example. Check generated differences for unrelated changes. Do not add a documentation generator for one example.
6. Check behavior before you measure performance. Compare the same operation across revisions. Measure compiler cost separately from runtime cost. Use existing build and browser budgets for application performance.

Upstream references

- [Development and test skills](https://github.com/Effect-TS/effect/tree/b16fde22dd9ade441a56c0b05006b171cf3a31a8/.agents/skills). Read the applicable development, test, or example guidance.
- [Performance analysis](https://github.com/Effect-TS/effect/tree/b16fde22dd9ade441a56c0b05006b171cf3a31a8/.agents/skills/performance-analysis). Use for compiler or runtime measurements.
- [Bundle analysis](https://github.com/Effect-TS/effect/tree/b16fde22dd9ade441a56c0b05006b171cf3a31a8/.agents/skills/bundle-analysis). Use when a change requires separate byte attribution.
