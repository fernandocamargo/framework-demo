# Fragments, not plumbing

[![CI](https://github.com/fernandocamargo/framework-demo/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/fernandocamargo/framework-demo/actions/workflows/ci.yml)
[![Flake hunt](https://github.com/fernandocamargo/framework-demo/actions/workflows/flake-hunt.yml/badge.svg)](https://github.com/fernandocamargo/framework-demo/actions/workflows/flake-hunt.yml)
[![Browsers: Chromium · Firefox · WebKit](https://img.shields.io/badge/browsers-Chromium%20%C2%B7%20Firefox%20%C2%B7%20WebKit-0969da)](#quality-and-performance-scorecard)
[![Node 24](https://img.shields.io/badge/node-24-0969da)](#run-it-locally)
[![License](https://img.shields.io/github/license/fernandocamargo/framework-demo?color=0969da)](license)

[![Rendering efficiency: 10/10](https://img.shields.io/badge/rendering_efficiency-10%2F10-2da44e)](#quality-and-performance-scorecard)
[![Browser performance: 10/10](https://img.shields.io/badge/browser_performance-10%2F10-2da44e)](#quality-and-performance-scorecard)
[![Code quality and coverage: 10/10](https://img.shields.io/badge/code_quality_%26_coverage-10%2F10-2da44e)](#quality-and-performance-scorecard)
[![Mobile Lighthouse (applied): 95/100](https://img.shields.io/badge/Lighthouse_mobile_%28applied%29-95%2F100-2da44e)](#quality-and-performance-scorecard)
[![Report LCP (applied): 2.43s](https://img.shields.io/badge/Report_LCP_%28applied%29-2.43s-2da44e)](#quality-and-performance-scorecard)
[![React Doctor: 0 findings](https://img.shields.io/badge/React_Doctor-0_findings-2da44e)](#quality-and-performance-scorecard)
[![Hooks in src/: 0](https://img.shields.io/badge/hooks_in_src%2F-0-2da44e)](#the-checks)

A React framework in which a screen is a folder of small files, and each file declares one thing. A build step supplies what each file asks for by name: data, messages, permissions, flags, the flow. So a product change can be a few lines in the file that owns it, and the review is the decision, not the plumbing around it.

This repository holds the framework ([`framework/`](framework/readme.md)) and Stockroom, a small back office built on it ([`src/`](src)).

- **[Live demo](https://fernandocamargo.github.io/framework-demo/)**: the app.
- **[Explainer](https://fernandocamargo.github.io/framework-demo/explainer/)**: the idea in twelve sheets, for developers and managers.
- **[Workshop](https://fernandocamargo.github.io/framework-demo/storybook/)**: every component folder in Storybook. No component story is written by hand.

## One change, and what the reviewer reads

The request, on the demo's product editor:

> Somebody else changed the product while I was editing it. The editor says "Your changes are still here." I press Close, and they are gone. It should ask first.

The editor's flow is a statechart in one file, [`state.ts`](src/components/app/routes/products/routes/%3Aid/routes/edit/state.ts). The change is `+4 −1` lines in that file:

```diff
       conflict: {
         description:
           "The product changed after editing started. Choose the newer read or save the draft anyway.",
         on: {
-          close: { actions: close },
+          close: [
+            { guard: isDirty, target: "confirmingDiscard" },
+            { actions: close },
+          ],
           keepMine: "overwriting",
           takeTheirs: { actions: reload, target: "editing" },
         },
       },
```

This is an example change. It is not applied in the repository. The lines around it are the file as it is.

What the reviewer reads:

- In a conflict, Close asks before it discards a changed draft.
- Three states answer `close`. `editing` and `failed` already check for unsaved changes. `conflict` did not. In a chart, the odd one stands out.
- The four added lines are the lines that `editing` and `failed` already hold in the same file.
- The target state already says what happens there: "The person chooses whether to discard unsaved changes."

What the reviewer does not read, because it does not change:

- Markup. The render already draws the question when the flow is in `confirmingDiscard`.
- Handlers and keys. The Close button, the Cancel button and the dialog's own dismissal all send one event, `close`.
- Messages and translations.
- Request code, cache keys and write rules.
- Loading and error flags.
- Effects that keep state in sync. The folder has none.

A complete change also adds one case to [`state.test.ts`](src/components/app/routes/products/routes/%3Aid/routes/edit/state.test.ts). That test drives the chart with no mounted React component and no request.

## One folder, file by file

A row of the product catalogue: [`src/components/app/routes/products/components/product-row/`](src/components/app/routes/products/components/product-row). With the stock flag on, each row has a plus and a minus button. These are the folder's files, as they are in the repository.

```text
product-row/
  types.ts      What a parent passes.
  props.ts      The values the render shows, worked out.
  async.ts      Its write, in its own terms.
  handlers.ts   What the buttons call.
  i18n.ts       Its messages. Each translation is checked against them.
  render.tsx    What the person sees.
  style.ts      How it looks. Owned by this folder alone.
```

The folder also holds its translation (`i18n/pt-br.json`), its skins (`style/skins/`), a helper for its buttons (`helpers/buttons.ts`), its workshop stage (`stage.tsx`), its `mocks.ts` and its tests.

**`types.ts`** declares what a parent passes. A parent that passes something else fails the type check.

```ts
import type { Product } from "@/services/products/types";

export type Props = { product: Product; query?: string };
```

**`props.ts`** is a plain function. It prepares the values for the render.

```ts
import {
  AVAILABILITY,
  classify,
  CURRENCY,
  formatMoney,
} from "@/components/app/routes/stock/helpers/format";

export default ({
  intl: { formatNumber },
  product: { brand = "", category, id, price, rating, stock, thumbnail, title },
  query = "",
}) => ({
  brand,
  category,
  currency: CURRENCY,
  href: `/products/${id}`,
  id,
  price: { text: formatMoney(formatNumber, price), value: price },
  query,
  rating: {
    text: formatNumber(rating, {
      maximumFractionDigits: 1,
      minimumFractionDigits: 1,
    }),
    value: rating,
  },
  stock: {
    availability: AVAILABILITY[classify(stock)],
    count: stock,
    level: classify(stock),
  },
  thumbnail,
  title,
});
```

**`async.ts`** names a service's operation. It imports no client and writes no cache key.

```ts
export const setStock =
  ({
    services: {
      products: { setStock },
    },
  }) =>
  (id: number, stock: number) =>
    setStock({ id, stock });
```

**`handlers.ts`** holds what the buttons call. Each handler returns the write's promise.

```ts
export const addOne =
  ({ async: { setStock }, id, stock: { count } }) =>
  () =>
    setStock(id, count + 1);

export const removeOne =
  ({ async: { setStock }, id, stock: { count } }) =>
  () =>
    setStock(id, Math.max(0, count - 1));
```

**`i18n.ts`** holds the messages in the source language. A message with ICU arguments reaches the render as a typed function.

```ts
export default {
  add: "Add one to stock",
  edit: "Edit",
  rated: "Rated {rating}",
  remove: "Remove one from stock",
  stock:
    "{level, select, out {Out of stock} low {Low: {count, number} left} other {{count, number} in stock}}",
};
```

**`render.tsx`** places markup. It reads the flag, the permission, the handlers and their `pending` flags from its parameter. It calls no hook.

<details>
<summary>The full file, 112 lines</summary>

```tsx
import { Button } from "react-aria-components";
import { Link } from "react-router";

import DeleteLink from "@/components/app/routes/products/components/delete-link";

import { render } from "./helpers/buttons";

export default ({
  acl: { allowed },
  brand,
  category,
  className,
  currency,
  flags: { stockCount },
  handlers: { addOne, removeOne },
  href,
  i18n: { add, edit, rated, remove, stock: describe },
  id,
  pending: { addOne: adding, removeOne: removing },
  price: { text: priceText, value: price },
  query,
  rating: { text: ratingText, value: rating },
  stock: { availability, count, level },
  thumbnail,
  title,
}) => (
  <li
    className={className}
    itemProp="itemListElement"
    itemType="https://schema.org/Product"
    itemScope
  >
    {thumbnail && (
      <img
        alt=""
        height="56"
        itemProp="image"
        loading="lazy"
        src={thumbnail}
        width="56"
      />
    )}
    <hgroup>
      <h3 itemProp="name">
        <Link to={{ pathname: href, search: query }}>{title}</Link>
      </h3>
      <p>
        {brand && (
          <span itemProp="brand" itemType="https://schema.org/Brand" itemScope>
            <span itemProp="name">{brand}</span>
          </span>
        )}
        {brand && category && " · "}
        {category && <span itemProp="category">{category}</span>}
      </p>
    </hgroup>
    <div itemProp="offers" itemType="https://schema.org/Offer" itemScope>
      <div>
        <link href={availability} itemProp="availability" />
        {stockCount && (
          <Button
            aria-label={remove}
            isDisabled={count === 0}
            isPending={adding || removing}
            render={render}
            onPress={removeOne}
            type="button"
          >
            −
          </Button>
        )}
        <data itemProp="inventoryLevel" value={count}>
          {describe({ count, level })}
        </data>
        {stockCount && (
          <Button
            aria-label={add}
            isPending={adding || removing}
            render={render}
            onPress={addOne}
            type="button"
          >
            +
          </Button>
        )}
      </div>
      <data itemProp="price" value={price}>
        {priceText}
      </data>
      <meta content={currency} itemProp="priceCurrency" />
    </div>
    <div className="actions">
      {allowed && (
        <Link to={{ pathname: `${href}/edit`, search: query }}>{edit}</Link>
      )}
      <DeleteLink id={id} query={query} title={title} />
    </div>
    {rating > 0 && (
      <span
        title={rated({ rating: ratingText })}
        itemProp="aggregateRating"
        itemType="https://schema.org/AggregateRating"
        itemScope
      >
        <data itemProp="ratingValue" value={rating}>
          {ratingText}
        </data>
        <meta content="5" itemProp="bestRating" />
      </span>
    )}
  </li>
);
```

</details>

**`style.ts`** is plain CSS in a function. The build scopes its rules to the folder's class. See [the file](src/components/app/routes/products/components/product-row/style.ts).

One entry beside the service says which reads a stock change touches. It is the first entry of [`src/services/products/writes.ts`](src/services/products/writes.ts):

```ts
  {
    operation: setStock,
    reads: [
      { operation: search, update: replace },
      { operation: get, update: revise },
    ],
  },
```

What came with those files:

- The list and the product page show the new count before the server answers.
- Both buttons show that they are busy. The render reads `pending.addOne` and `pending.removeOne`.
- When the server refuses, the earlier answer comes back, unless a newer one has replaced it.
- The touched reads are read again.
- A failed write reaches the app's toast queue.

What nobody wrote: a query key, a loading flag, a rollback snapshot, a hook, or a type for what the framework hands in.

### The other file names

A file's name says what it is for. A new concern is a new file beside the others.

| File                  | What it declares                                                                   | An example                                                                                       |
| --------------------- | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| `state.ts`            | The flow, as a statechart that reads like its requirements.                        | [the product editor](src/components/app/routes/products/routes/%3Aid/routes/edit/state.ts)       |
| `forms/<name>/`       | A form: its defaults and a schema. The render marks native inputs with `field`.    | [the sign-in form](src/components/app/components/session/forms/sign-in)                          |
| `acl.ts`              | Whether the folder's actions are allowed. The folders below it read `acl.allowed`. | [orders](src/components/app/routes/orders/acl.ts)                                                |
| `shortcuts.ts`        | The keys the folder answers. The command palette lists them.                       | [the catalogue](src/components/app/routes/products/shortcuts.ts)                                 |
| `placeholder.tsx`     | What shows while a read waits.                                                     | [the catalogue](src/components/app/routes/products/placeholder.tsx)                              |
| `error.tsx`           | What shows when a read fails, with a retry in place.                               | [the catalogue](src/components/app/routes/products/error.tsx)                                    |
| `i18n/<locale>.json`  | A translation, checked against `i18n.ts`.                                          | [the editor, pt-BR](src/components/app/routes/products/routes/%3Aid/routes/edit/i18n/pt-br.json) |
| `style/skins/<name>/` | The folder's CSS for one skin: default, dark or broadsheet.                        | [the product row](src/components/app/routes/products/components/product-row/style/skins)         |
| `mocks.ts`            | Variations of the component's inputs. The workshop makes a story from each.        | [the product row](src/components/app/routes/products/components/product-row/mocks.ts)            |

Services and clients are folders too. A service in [`src/services/`](src/services) exports operations, and each operation receives its clients. A client in [`src/clients/`](src/clients) wraps one transport. The [framework's guide](framework/readme.md) describes every layer, and [Your first feature](framework/guide.md) gives seven small examples, each checked by a test.

## How it works

Most React libraries work while the app runs. This framework also works before that. The build reads each file as a syntax tree and completes it where it stands.

1. **A Vite plugin reads the folders** ([`framework/plugin/`](framework/plugin)). A folder with a `render.tsx` is a component. Importing the folder gives the component. Route folders become the [React Router](https://reactrouter.com/) tree. No component, route, service or client is registered by hand.
2. **The build supplies what a file names.** A file destructures `services`, `routes`, `i18n`, `flags`, `acl`, `session` or `state` in its parameter. The build supplies each one from the library behind it. The file calls no hook.
3. **A TypeScript plugin teaches the editor** ([`framework/typescript/`](framework/typescript)). Completions, hovers and errors know what each file receives. Nobody writes those types. `npm run typecheck` runs the same plugin on the command line.
4. **Convention checks name the mistakes**, with the file and the rule, in the build, in the type check and in the editor. [The list](framework/readme.md#mistakes-it-names) is in the framework's guide.

In VS Code, choose "Use Workspace Version" for TypeScript, so that the plugin loads. [`.vscode/`](.vscode) offers it once. See [Editors](framework/readme.md#editors).

The framework does not replace the libraries. React Router, TanStack Query, XState, React Hook Form and Redux Toolkit do the work. The framework connects them, and keeps some logic of its own.

## The checks

An agent that builds a screen here fills in declarations. It has no fetching, caching or progress state to invent. When it reaches for a hook, the tools refuse it. For a router hook, they name the value to read instead.

**A hook is refused, with its repair.** The build and the type checker both stop this file:

```tsx
import { useNavigation } from "react-router";

export default () => <div aria-busy={useNavigation().state !== "idle"} />;
```

The message names the hook and gives the repair: "Read routes.navigation in the layer's parameter." The repaired file:

```tsx
export default ({
  routes: {
    navigation: { state },
  },
}) => <div aria-busy={state === "idle" ? undefined : true} />;
```

Both files are in [Your first feature](framework/guide.md), and a test compiles them. The app's production code in `src/` calls no hook, in 67 component folders. Some of its tests call hooks to drive the app.

More checks, all in `npm run check`:

- **A misspelt event does not compile.** A flow accepts only the events its chart names. Send `"opne"` for `"open"`, and the type check fails on that word.
- **A chart without a test is refused** (`npm run check:state-tests`), and initial state entries are statically checked against side effects (`npm run check:initial-entry`). The app has seven charts and seven colocated tests.
- **A style stays in its folder** (`npm run check:styles`). A parent's rule that reaches into a child component is refused using Lightning CSS and PostCSS selector inspection.
- **Translations are checked against their messages.** A missing key, an unknown key or a lost ICU argument stops the type check.
- **Types live in `types.ts`**, modules export their declarations, and props are sorted: [ESLint](https://eslint.org/) rules of the repository, in [`tools/eslint/`](tools/eslint), with inline disable comments structurally forbidden (`noInlineConfig: true`).
- **Strictness cannot drift silently.** [`tools/oxlint/strictness.test.mjs`](tools/oxlint/strictness.test.mjs) pins every disabled lint rule and every strict TypeScript compiler flag across ESLint, Oxlint and `tsconfig*.json`.

Beyond `npm run check`:

- **End-to-end tests.** 161 [Playwright](https://playwright.dev/) tests in 22 specs drive the production build. CI runs them in Chromium, WebKit and Firefox (483 browser runs per push, zero retries), and a nightly workflow repeats them five times per engine (2,415 runs).
- **A render gate** (`npm run perf:gate`). It runs three routes, from two starting settings, three times each, in the three engines: 54 runs. It fails when a consumer component renders again with unchanged output, when React discards a render, or when a component unmounts after startup. See [`perf/readme.md`](perf/readme.md).
- **Stories as tests** (`npm run test-storybook`). All 158 generated stories from 67 component folders render in Chromium, WebKit and Firefox (474 browser runs across nine CI shards).

## Quality and performance scorecard

The top-row badges (`CI`, `Flake hunt`, `License`) update live from GitHub. The second-row scorecard, Lighthouse and React Doctor badges reflect the latest full audit on `main` ([`1220054c`](https://github.com/fernandocamargo/framework-demo/commit/1220054cbfa7314d36886f8fbaae99e378b98517)). Every point in these scores is asserted deterministically against a fixed pass/fail threshold rather than a subjective grade.

### How the score ranges are defined

Stockroom tracks three **0–10** lab scorecards and keeps **Lighthouse** separate on its own **0–100** scale:

- **Binary points only (`0` or `1`).** Every criterion has a single required outcome. There is no partial credit, no weighted curve, no skipped test, no weakened lint rule and no test retry.
- **Browser performance (`0–10`).** Ten independent runtime checks: points 1–5 verify React render and component-identity discipline; points 6–10 verify real-browser abort propagation, live-stream DOM stability, layout stability (CLS) and mobile loading under applied throttling (LCP and TBT).
- **Rendering efficiency (`0–10`).** Points 1–5 of the browser suite normalized to 10 (each check worth 2 points), isolating the framework's core zero-wasted-render invariant while keeping raw counters as the source of truth.
- **Code quality and regression coverage (`0–10`).** Ten checks spanning static analysis, type and compiled-transform verification, repository invariants, production build, multi-engine E2E, multi-engine Storybook, static React Doctor diagnostics, skin deduplication and framework-aware dead-code accuracy.
- **Mobile Lighthouse (`0–100`).** Measured on `/report` over local **HTTP/2 with gzip** and **applied Chrome DevTools throttling** (median of 3 runs with a healthy fixture WebSocket), rather than simulated throttling.

| Score                                |                    Target | Dec 10 baseline (`b1109af0`) | Audited `main` (`1220054c`) |
| ------------------------------------ | ------------------------: | ---------------------------: | --------------------------: |
| Rendering efficiency                 |                     10/10 |                         8/10 |                   **10/10** |
| Browser performance                  |                     10/10 |                         7/10 |                   **10/10** |
| Code quality and regression coverage |                     10/10 |                         7/10 |                   **10/10** |
| Report applied mobile Lighthouse     | ≥ 90/100 (LCP ≤ 2,500 ms) |        89/100 (3,008 ms LCP) |   **95/100 (2,425 ms LCP)** |

### Rendering and browser performance (10 points)

Points 1–5 determine **Rendering efficiency** (normalized out of 10); all 10 points determine **Browser performance**.

| Point | Required assertion                                                                | Deterministic method                                                                                                     | Audited (`1220054c`)                                |
| ----- | --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------- |
| 1     | Zero unchanged consumer commits across the rendering gate                         | `npm run perf:gate` (React profiling build + `<Profiler>` fiber recorder across 54 runs in Chromium, WebKit and Firefox) | **Pass** (`0`, 54/54)                               |
| 2     | Zero recorded discarded consumer calls across the rendering gate                  | Same 54-run three-engine gate (`perf/gate.mjs`, including cold `pt-BR/dark` visits)                                      | **Pass** (`0`, 54/54)                               |
| 3     | Zero unintended post-startup component unmounts                                   | Same 54-run three-engine gate (`perf/gate.mjs`)                                                                          | **Pass** (`0`, 54/54)                               |
| 4     | Zero unchanged wrapper commits in same-page Report navigation                     | Report query/history transitions in `perf/gate.mjs` (`perf/steps.mjs`)                                                   | **Pass** (`0`, 54/54)                               |
| 5     | Zero React commits in the traced valid 80-keystroke editor burst                  | Chrome DevTools Protocol (CDP) traced typing burst over the profiling build (`node` and `focus` identity verified)       | **Pass** (`0` commits, `node: true`, `focus: true`) |
| 6     | Departing a pending native search aborts the in-flight request                    | Fixtured `AbortController` transport-close + `AbortError` check (`RUNS=4` across Chromium, Firefox and WebKit)           | **Pass** (`12/12`, 4/4 each)                        |
| 7     | Four-batch Kraken live-trades replay preserves the unrelated rates table DOM node | Live WebSocket replay across Chromium, Firefox and WebKit (`3` runs per engine)                                          | **Pass** (`9/9` retained)                           |
| 8     | Median mobile Report CLS ≤ 0.10 during the Kraken live-trades replay              | Browser Layout Instability API (`layout-shift`) during the four-batch mobile replay                                      | **Pass** (`0.0000` CLS across 3 engines)            |
| 9     | Median mobile Report LCP ≤ 2,500 ms under applied Lighthouse throttling           | Lighthouse 13, local HTTP/2 + gzip, applied DevTools throttling, 3 runs with healthy fixture WebSocket                   | **Pass** (`2,425 ms` median; score `95/100`)        |
| 10    | Median mobile Report TBT ≤ 200 ms under applied Lighthouse throttling             | Same 3-run applied mobile Lighthouse suite                                                                               | **Pass** (`0 ms` median; `0.0003` CLS)              |

### Code quality and regression coverage (10 points)

| Point | Required assertion                                              | Deterministic method                                                                                                                        | Audited (`1220054c`)                                      |
| ----- | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| 1     | ESLint, Oxlint and formatter checks green                       | `npm run lint`, `npm run lint:slop` (`--deny-warnings`), `npm run format:check` (`oxfmt`)                                                   | **Pass** (`0` warnings/errors)                            |
| 2     | Type checking and compiled-transform checks green               | `npm run typecheck` (`tsc` + framework TS plugin) and `npm run check:transforms`                                                            | **Pass** (705 files, `0` findings)                        |
| 3     | Layer, invariant, lockfile checks and production build green    | `check:lockfile`, `check:initial-entry`, `check:styles`, `check:state-tests`, `check:references`, `check:playwright-image`, `npm run build` | **Pass** (`189.1 KB` gz on `/report`, 5 preloaded chunks) |
| 4     | Node framework and tooling tests green                          | `npm run test:framework` (`node --test`, 4 shards in CI)                                                                                    | **Pass** (`774/774`)                                      |
| 5     | Vitest unit project green on the full run                       | `npm run test:unit` (app, runtime, microdata, perf recorder)                                                                                | **Pass** (`566/566`)                                      |
| 6     | Three-engine production E2E green on the first run              | `npm run e2e` in Chromium, Firefox and WebKit (pinned Playwright container, zero retries)                                                   | **Pass** (`483/483`, CI attempt 1)                        |
| 7     | Three-engine Storybook browser suite and static build green     | `npm run test-storybook` (9 CI shards) + `npm run build-storybook`                                                                          | **Pass** (`474/474`, CI attempt 1)                        |
| 8     | Zero static React Doctor warnings and errors                    | `npm run doctor` (pinned `react-doctor@0.9.23`, telemetry off, `--blocking warning`)                                                        | **Pass** (`0` warnings, `0` errors)                       |
| 9     | Zero byte-identical default/dark skin pairs                     | Dark skins inherit `default` unless they differ; verified across all component folders                                                      | **Pass** (`0` identical pairs)                            |
| 10    | Zero browser-loaded stylesheets misclassified as certainly dead | `npm run dead` (Knip + framework mount-graph reachability scanner)                                                                          | **Pass** (`0` misclassified skins)                        |

### Measurement and verification toolchain

Every tool below runs from the repository's scripts or CI workflows with pinned versions and zero telemetry where supported:

| Category                                     | Tools and Web Platform APIs                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | What they assert                                                                                                                                                                                                                                                                                                                                                                       |
| -------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Core Web Vitals & loading                    | [`web-vitals`](https://github.com/GoogleChrome/web-vitals) 6 (`onLCP`, `onINP`, `onCLS`) · [Lighthouse](https://developer.chrome.com/docs/lighthouse) 13 (`h2-gzip`, applied DevTools throttling)                                                                                                                                                                                                                                                                                                                                                                 | Field-equivalent LCP, INP and CLS during development (`src/main.tsx`) and reproducible lab mobile Lighthouse audits over HTTP/2 + gzip.                                                                                                                                                                                                                                                |
| Web Platform performance APIs & traces       | [Long Animation Frames (LoAF)](https://developer.mozilla.org/en-US/docs/Web/API/PerformanceLongAnimationFrameTiming) · [Event Timing](https://developer.mozilla.org/en-US/docs/Web/API/PerformanceEventTiming) · [Layout Instability](https://developer.mozilla.org/en-US/docs/Web/API/LayoutShift) · [LCP](https://developer.mozilla.org/en-US/docs/Web/API/LargestContentfulPaint) · Chrome DevTools Protocol (CDP)                                                                                                                                             | [`perf/frames.mjs`](perf/frames.mjs) observes frames > 50 ms, script duration, forced style/layout stacks and interaction latency without React instrumentation; CDP traces isolate forced layouts and keystroke bursts.                                                                                                                                                               |
| React diagnostics & render profiling         | [React Doctor](https://github.com/millionco/react-doctor) (`0.9.23`) · React `<Profiler>` & fiber recorder ([`perf/gate.mjs`](perf/gate.mjs), [`perf/cycles.mjs`](perf/cycles.mjs), [`perf/recorder.js`](perf/recorder.js))                                                                                                                                                                                                                                                                                                                                       | [`perf/doctor.mjs`](perf/doctor.mjs) runs React Doctor's static scan (blocking on warnings) and CDP runtime trace scan with telemetry off; the render gate enforces strict zero wasted commits, discards and post-startup unmounts across all 3 engines.                                                                                                                               |
| Linters, Rust type-aware rules & formatting  | [Oxlint](https://oxc.rs/docs/guide/usage/linter) 1.96 · [`@cloudflare/oxlint-config`](https://github.com/cloudflare/oxlint-config) · [`tsrs`](https://github.com/oxc-project/tsrs) · [`anti-slop`](tools/oxlint/anti-slop/upstream.md) · [ESLint](https://eslint.org/) 10 · [`typescript-eslint`](https://typescript-eslint.io/) · [`eslint-plugin-react-hooks`](https://react.dev/reference/eslint-plugin-react-hooks) (React Compiler rules) · [`eslint-plugin-perfectionist`](https://perfectionist.dev/) · [oxfmt](https://oxc.rs/docs/guide/usage/formatter) | Zero-warning linting across Oxlint (including Cloudflare's preset, Rust type-aware checks via `tsrs`, and 11 `anti-slop` / Effect rules) and ESLint (`noInlineConfig: true`, React Compiler hook rules, and 9 custom `framework/*` AST rules), locked against drift by [`strictness.test.mjs`](tools/oxlint/strictness.test.mjs).                                                      |
| Compiler, CSS, dead code & supply chain      | [TypeScript](https://www.typescriptlang.org/) 5.9 + framework TS plugin · [Lightning CSS](https://lightningcss.dev/) & [PostCSS](https://postcss.org/) · [Knip](https://knip.dev/) 6 + [`framework/cli/dead.ts`](framework/cli/dead.ts) · [`lockfile-lint`](https://github.com/lirantal/lockfile-lint)                                                                                                                                                                                                                                                            | Injected layer types and compiled-output hook linting (`check:transforms`), folder-scoped CSS ownership (`check:styles`), XState initial-entry purity (`check:initial-entry`), colocated state tests (`check:state-tests`), path & reference hygiene (`lint:paths`, `check:references`), mount-graph dead-code tracking (`dead`) and HTTPS npm lockfile provenance (`check:lockfile`). |
| Multi-engine browser, a11y & semantic markup | [Playwright](https://playwright.dev/) 1.65 (`mcr.microsoft.com/playwright:v1.65.2-noble`) · [Storybook](https://storybook.js.org/) 11 + `@storybook/addon-vitest` + `@vitest/browser-playwright` + `@storybook/addon-a11y` (axe-core) · Schema.org `30.1` microdata validator ([`framework/microdata/`](framework/microdata)) · [Vitest](https://vitest.dev/) 5 · [Testing Library](https://testing-library.com/) · [MSW](https://mswjs.io/) 3 · Node `node:test`                                                                                                 | 161 E2E specs and 158 generated stories across Chromium, Firefox and WebKit, Storybook-to-app computed-style parity (`npm run parity`), live DOM Schema.org microdata validation (`e2e/microdata.spec.ts`), Playwright container-version parity (`check:playwright-image`), 566 Vitest unit tests and 774 Node framework tests.                                                        |

### Automated execution cadence

- **Every push and pull request ([`.github/workflows/ci.yml`](.github/workflows/ci.yml)):** `classify` routes app and framework changes through 21 parallel jobs (`check`, 4× `framework-tests`, 9× `stories`, 3× `e2e`, `renders`, `dead-code`) gated by a single required `ci-gate`. Changes limited to standalone articles under `public/` run `static-check` instead, failing open to the full app suite whenever the diff base is ambiguous. Every release lands on a `ci/` branch first and moves to `main` (triggering `pages` and GitHub Pages `deploy`) only when `ci-gate` passes.
- **Every night ([`.github/workflows/flake-hunt.yml`](.github/workflows/flake-hunt.yml)):** Runs the full 161-test E2E suite five times in Chromium, WebKit and Firefox (`--repeat-each=5`, 2,415 browser runs, zero retries) and uploads traces on any failure so timing bugs surface before they block a release.
- **Deterministic lab and release audits:** `npm run doctor`, `npm run perf:frames`, `npm run parity`, and the HTTP/2 + gzip applied-throttling Lighthouse, live-trades replay, native-search-abort and 80-keystroke CDP editor trace suite verify every scorecard point before a release updates the pinned metrics above.

## The stack

| Area           | Libraries                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Rendering      | [React](https://react.dev/) 19.3 with [React Compiler](https://react.dev/learn/react-compiler) · [React Router](https://reactrouter.com/) 8 · [React Aria Components](https://react-spectrum.adobe.com/react-aria/)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Data and state | [TanStack Query](https://tanstack.com/query/latest) 5 · [XState](https://stately.ai/docs/xstate) 5 · [Redux Toolkit](https://redux-toolkit.js.org/) 2 · [React Hook Form](https://react-hook-form.com/) 7 · [Effect](https://effect.website/) Schema                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| Across the app | [FormatJS](https://formatjs.github.io/) for messages · [OpenFeature](https://openfeature.dev/) for flags · [react-error-boundary](https://github.com/bvaughn/react-error-boundary) · [TanStack Hotkeys](https://tanstack.com/hotkeys/latest)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| Clients        | A client folder wraps one transport: the platform's `fetch` or `WebSocket`, or a library. The repository has client folders on `fetch`, [axios](https://axios-http.com/), [Apollo Client](https://www.apollographql.com/docs/react/), [tRPC](https://trpc.io/), [Socket.IO](https://socket.io/), [MQTT.js](https://github.com/mqttjs/MQTT.js) and [Firebase](https://firebase.google.com/docs).                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| Build          | [Vite](https://vite.dev/) 8 · [TypeScript](https://www.typescriptlang.org/) 5.9 · the framework's Vite plugin and TypeScript plugin                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Checks         | [Vitest](https://vitest.dev/) 5 · Node `node:test` · [Playwright](https://playwright.dev/) · [Storybook](https://storybook.js.org/) 11 (`addon-a11y`, `addon-vitest`) · [MSW](https://mswjs.io/) 3 · [Testing Library](https://testing-library.com/) · [ESLint](https://eslint.org/) 10 · [Oxlint](https://oxc.rs/docs/guide/usage/linter) (`tsrs`, `@cloudflare/oxlint-config`, `anti-slop`) · [oxfmt](https://oxc.rs/docs/guide/usage/formatter) · [Knip](https://knip.dev/) 6 · [React Doctor](https://github.com/millionco/react-doctor) · [Lighthouse](https://developer.chrome.com/docs/lighthouse) · [`web-vitals`](https://github.com/GoogleChrome/web-vitals) · [Lightning CSS](https://lightningcss.dev/) · [PostCSS](https://postcss.org/) · [`lockfile-lint`](https://github.com/lirantal/lockfile-lint) · Schema.org microdata |

## Principles

1. **The consumer's code comes first.** Start from the code a screen should contain. Derive the implementation from it.
2. **The folder is the API.** Names are the wiring. A new concern is a new file beside the others.
3. **No hooks in your code.** Ask for a value by name. The build supplies it.
4. **We do not reinvent the wheel.** The platform first, then a maintained library. The framework is the glue.
5. **Flows are charts**, not effects. A chart can be read, tested and diffed.
6. **The diff is the decision.** If a reviewer has to read plumbing, the framework has failed.

## Run it locally

Use Node 24, as CI does. Use macOS, Linux or WSL: route folders such as `routes/:id` have a colon in their names, and Git for Windows cannot check them out.

```sh
npm ci
npm run dev        # http://localhost:5180
```

The dev server reads live public data. The back office reads [DummyJSON](https://dummyjson.com/). The exchange-rate report at `/report` reads Frankfurter's reference rates and Kraken's public trades. `/observatory` shows Helsinki trams from HSL over MQTT, and the EMSC earthquake catalog. DummyJSON acknowledges a write but does not keep it, so a later read can restore the earlier value. The end-to-end tests serve fixed responses instead.

The observatory can show a satellite image for an earthquake. For that, create a public Mapbox token with the `styles:tiles` scope and allow `http://localhost:5180`. Set `VITE_MAPBOX_TOKEN` in the git-ignored `.env.local`, restart Vite, and open the page on `localhost`. [Mapbox token restrictions](https://docs.mapbox.com/accounts/guides/tokens/#url-restrictions).

Data credits: [NASA Blue Marble imagery](https://commons.wikimedia.org/wiki/File:Land_ocean_ice_2048.jpg) under [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). Earthquake records from [EMSC SeismicPortal](https://www.seismicportal.eu/realtime.html) under CC BY 4.0. The Helsinki street map from [City of Helsinki, City Survey Services](https://www.hel.fi/en/decision-making/information-on-helsinki/maps-and-geospatial-data/make-better-use-of-geospatial-data/open-geographic-data) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Tram positions from [HSL's high-frequency feed](https://digitransit.fi/en/developers/apis/5-realtime-api/vehicle-positions/high-frequency-positioning/). Countries from [Countries GraphQL](https://github.com/trevorblades/countries).

### Scripts

| Script                                  | What it does                                                                                                                                                                             |
| --------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run dev`                           | The dev server, on port 5180.                                                                                                                                                            |
| `npm run build`, `npm run preview`      | The production build, and a server for it on port 5181.                                                                                                                                  |
| `npm run check`, `npm run check:static` | All 11 static gates (lockfile, initial-entry, styles, state tests, references, Playwright image pin, ESLint, Oxlint, oxfmt, typecheck, transforms), plus unit/framework tests and build. |
| `npm run typecheck`                     | Writes the folders' declarations and the stories, then runs TypeScript with the framework's plugin and its convention checks.                                                            |
| `npm run test`                          | The unit tests: Node's test runner for the tooling, Vitest for the app and the runtime.                                                                                                  |
| `npm run lint`, `npm run lint:slop`     | ESLint, with the path check. Oxlint, with warnings denied.                                                                                                                               |
| `npm run format`                        | Fixes what ESLint and Oxlint can fix, then formats with oxfmt.                                                                                                                           |
| `npm run e2e`                           | Builds, serves and runs the end-to-end tests. Locally in Chromium. Set `WEBKIT` or `FIREFOX` to a browser executable to add an engine. Run `npx playwright install chromium` once.       |
| `npm run perf:gate`                     | The 54-run render gate, in Chromium, WebKit and Firefox.                                                                                                                                 |
| `npm run perf`, `npm run perf:frames`   | Render counts and Long Animation Frame / Event Timing / forced-layout measurements for one flow. See [`perf/readme.md`](perf/readme.md).                                                 |
| `npm run doctor`                        | Static React Doctor scan (`react-doctor@0.9.23`, telemetry off, blocking on warnings); pass `runtime` for the CDP trace scan.                                                            |
| `npm run storybook`                     | The workshop, on port 6006.                                                                                                                                                              |
| `npm run test-storybook`                | Renders all 158 generated stories in Chromium, WebKit and Firefox.                                                                                                                       |
| `npm run parity`                        | Compares computed styles between the production app and static Storybook build across Chromium, Firefox and WebKit.                                                                      |
| `npm run framework:explain`             | The framework's command-line explainer.                                                                                                                                                  |
| `npm run dead`                          | Knip plus the framework's mount-graph dead-code report.                                                                                                                                  |

Conventions of the repository:

- File and folder names are lower case, except the agents' instruction files (`AGENTS.md`, `CLAUDE.md`, `SKILL.md`). `npm run lint:paths` checks it.
- In `src/` and `framework/`, a relative import points into the same folder or below it. Use `@/` for app imports across folders.
- In `src/` and `framework/`, module-scope declarations are exported.

## Smaller models

The hypothesis: with so few choices left, a smaller and cheaper model can do much of the feature work of a medium to complex web application. The largest models then write the specification and review the result. It is a hypothesis. This is what was measured so far.

**Claude Haiku 5.5, November 2026.** Five demo features were built from briefs.

- Seven runs of Haiku 5.5 wrote 84.7% of the lines that the features added. A Sonnet 5.5 run wrote 9.5%. Opus 5.5 wrote the last 5.8% after the runs, with most of the two framework changes that the features needed.
- Fable 5.2 wrote the briefs, and Opus 5.5 added notes on the repository. Opus 5.5 checked every change before it landed.
- Four of the seven runs passed the checks at their first report. Three stopped at a failing test and asked, as their instructions said. All seven passed at their last report: the check, and every end-to-end test in Chromium and WebKit.
- Briefs and supervision were not free. The larger models wrote 58% as many output tokens as the smaller ones, and read twice as much cached input.
- These runs used the November version of this repository.

**Open-weight models on one Mac, December 2026.** The tasks were small: 8 to 20 lines in 1 to 5 files, on the current code. The tasks and their logs are not public yet.

- Four of five runs of Qwen3-Coder 30B passed `npm run check` when the specification gave the exact code, step by step: two as the model left them, and two after the project's own fixers. Over all eight of its runs, four passed.
- On a larger feature, the model's code passed its unit tests, but failed both end-to-end tests in all three browsers and the project's check. It missed the framework's contract for a handler, which the specification stated.
- gpt-oss 20B, on one task with no step-by-step specification, passed in none of three tries.
- The models reported success even when the check failed. Only the checks count.

These are small samples. The Haiku figures come from the session logs of those runs, and the November version's README lists each run. The [explainer](https://fernandocamargo.github.io/framework-demo/explainer/) gives the details.

## Known gaps and open questions

This is a working draft, not a published library.

Known gaps:

- After a change of language, a route's read can still receive the earlier language's client.
- WebKit can keep a failed lazy chunk failed. The fallback is to go to another page.
- Flags come from a provider in memory, one for each tab. A flag changed in one tab does not reach the others. Reads refresh on focus, and nothing pushes a change between tabs.
- The workshop's controls for service answers are planned, not built.
- Tests and ESLint do not load the TypeScript plugin. A test file gets the injected types only through `npm run typecheck`.

Open questions:

- How should an unsaved draft block Back, links and redirects?
- What is the telemetry interface? It is not designed yet.
- What are the contracts for aborting and intercepting requests?
- What does offline use support, and should these folders have a server-side counterpart?

## The November version

The tag [`2026-11-17`](https://github.com/fernandocamargo/framework-demo/tree/2026-11-17) holds the version of 17 November 2026. The Haiku 5.5 runs above built on it. Its README lists who wrote each feature: the model of each run, its lines, and what the supervising session changed.

## Partnerships and contact

Tokens and compute would let the model trials run at scale, and would let an open model train on checked examples. Teams that want to try the framework on a real application are welcome. So are reviewers of any of its parts.

- Email: [camargodelbuono@gmail.com](mailto:camargodelbuono@gmail.com)
- LinkedIn: [fernandocamargodelbuono](https://www.linkedin.com/in/fernandocamargodelbuono)
- GitHub: [fernandocamargo](https://github.com/fernandocamargo)

## License

[Apache License 2.0](license). Copyright 2026 Fernando Camargo Del Buono. The images credited in [Run it locally](#run-it-locally) keep their own licenses.
