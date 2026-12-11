# Fragments, not plumbing

[![CI](https://github.com/fernandocamargo/framework-demo/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/fernandocamargo/framework-demo/actions/workflows/ci.yml)
[![Flake hunt](https://github.com/fernandocamargo/framework-demo/actions/workflows/flake-hunt.yml/badge.svg)](https://github.com/fernandocamargo/framework-demo/actions/workflows/flake-hunt.yml)
[![Browsers: Chromium · Firefox · WebKit](https://img.shields.io/badge/browsers-Chromium%20%C2%B7%20Firefox%20%C2%B7%20WebKit-0969da)](#verification-and-scorecard)
[![Hooks in src/: 0](https://img.shields.io/badge/hooks_in_src%2F-0-2da44e)](#verification-and-scorecard)
[![License](https://img.shields.io/github/license/fernandocamargo/framework-demo?color=0969da)](license)

A React framework where a screen is a folder of small files, and each file declares one thing. A build step supplies what each file asks for by name — data, messages, permissions, flags, forms, the flow — so a product change is a few lines in the file that owns it, and code review is the decision, not the plumbing around it.

**[Live demo](https://fernandocamargo.github.io/framework-demo/)** · **[Explainer](https://fernandocamargo.github.io/framework-demo/explainer/)** · **[Workshop (Storybook)](https://fernandocamargo.github.io/framework-demo/storybook/)** · **[Manifesto](https://fernandocamargo.github.io/framework-demo/manifesto/)** · **[Framework guide](framework/readme.md)**

<p>
  <a href="https://fernandocamargo.github.io/framework-demo/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset=".github/assets/stockroom-report-dark.png" />
      <img alt="Stockroom — Exchange rates report with live BTC/USD trades" src=".github/assets/stockroom-report-light.png" width="100%" />
    </picture>
  </a>
</p>

_Stockroom: a five-route back office built on [`framework/`](framework/readme.md) in [`src/`](src) with zero React hooks across 67 component folders. Above: `/report` (Frankfurter FX rates, Countries GraphQL, live Kraken WebSocket trades — 95/100 applied mobile Lighthouse, 2.43 s LCP)._

Inside Stockroom: **Report** (`/report`, FX rates and live Kraken trades) · **Products & Stock** (`/products`, `/stock`, catalogue search, optimistic stock updates, conflict-safe product editor, bulk pricing) · **Orders** (`/orders`, role-gated operations with cancellation-safe reads) · **Maps / Observatory** (`/observatory`, Helsinki trams over MQTT and live EMSC earthquakes).

## One change, and what the reviewer reads

The request, on the product editor:

> Somebody else changed the product while I was editing it. The editor says "Your changes are still here." I press Close, and they are gone. It should ask first.

The editor's flow lives in one statechart file, [`state.ts`](src/components/app/routes/products/routes/%3Aid/routes/edit/state.ts). The entire change is `+4 −1` lines:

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

_(Example change; not applied in the repository. The surrounding lines are the file as it stands.)_

**What the reviewer reads:**

- In `conflict`, pressing Close checks `isDirty` before discarding unsaved edits.
- Three states answer `close`. `editing` and `failed` already guarded it; `conflict` did not. In a chart, the missing guard stands out immediately.
- The target state, `confirmingDiscard`, already exists in the same file.

**What the reviewer never has to read, because none of it changes:** markup, button handlers, keyboard shortcuts, translations, cache keys, write rules, loading flags, or `useEffect` synchronization. The folder has no effects.

A complete change adds one case to [`state.test.ts`](src/components/app/routes/products/routes/%3Aid/routes/edit/state.test.ts), driving the chart with no mounted React component and no network request.

## How it works, and why it is not magic

Most React libraries wire everything at runtime. This framework wires it at build time: a Vite plugin reads each folder as a syntax tree and generates the exact hook calls each file asked for by name.

```mermaid
flowchart LR
  A["Component folder (plain files, zero hooks)"] --> B["Vite plugin + TypeScript plugin"]
  B --> C["React 19 + Compiler · Router · Query · XState · RHF · Redux"]
  B --> D["IDE types + compile-time convention checks"]
```

Four questions senior React engineers usually ask first:

- **Is this untyped magic?** No. A [TypeScript language-service plugin](framework/typescript) computes every injected input (`data`, `services`, `routes`, `i18n`, `flags`, `acl`, `session`, `state`, `forms`, `pending`) from the folder's siblings. Completions, hovers, and `npm run typecheck` see the exact types with no manual annotations. _(In VS Code, choose "Use Workspace Version" via [`.vscode/`](.vscode).)_
- **Does it lock you into a custom runtime?** No. React Router, TanStack Query, XState, React Hook Form, Redux Toolkit, FormatJS, and OpenFeature do the real work. The build generates standard hook wiring that compiles cleanly under React Compiler and Fast Refresh.
- **What keeps hooks out of product code?** Enforcement, not convention. Calling a hook in `src/` fails the build, the type check, and ESLint — and names the exact parameter to read instead.
- **How do you test a folder?** Statecharts, `props.ts`, `handlers.ts`, and service operations run as plain functions. Component tests use [`framework/testing`](framework/readme.md), and Storybook generates all 158 stories directly from each folder's `mocks.ts` with zero hand-written story files.

## One folder, file by file

One row of the product catalogue: [`src/components/app/routes/products/components/product-row/`](src/components/app/routes/products/components/product-row). With the stock flag enabled, each row renders optimistic `−` and `+` stock controls.

```text
product-row/
  types.ts        What a parent passes.
  props.ts        Plain transform preparing values for render.
  async.ts        Its write, in the folder's own terms.
  handlers.ts     What the buttons call.
  i18n.ts         Source messages (translations checked against them).
  render.tsx      Markup only; reads injected inputs, calls no hook.
  style/skins/    Scoped CSS per skin (default, broadsheet; dark inherits default).
```

The folder also holds its translation (`i18n/pt-br.json`), button helper (`helpers/buttons.ts`), workshop stage (`stage.tsx`), `mocks.ts`, and colocated tests.

**`types.ts`** declares what a parent passes:

```ts
import type { Product } from "@/services/products/types";

export type Props = { product: Product; query?: string };
```

**`props.ts`** is a pure function:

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

**`async.ts`** binds a service operation — no client import, no cache key:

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

**`handlers.ts`** returns the write promise; the framework tracks `pending` automatically:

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

**`i18n.ts`** declares source messages; ICU arguments arrive in `render.tsx` as typed functions:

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

**`render.tsx`** reads `acl`, `flags`, `handlers`, `i18n`, and `pending` from its parameter, with zero hooks:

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

**`style/skins/default/index.ts`** holds plain CSS scoped by the build to this folder alone ([see the file](src/components/app/routes/products/components/product-row/style/skins/default/index.ts)). And one entry beside the service in [`src/services/products/writes.ts`](src/services/products/writes.ts) declares which reads a stock update touches, with type-checked updaters:

```ts
  {
    operation: setStock,
    reads: [
      { operation: search, update: replace },
      { operation: get, update: revise },
    ],
  },
```

**What came for free:** optimistic updates in both the list and detail page, per-button `pending` state, automatic rollback on server rejection, targeted revalidation, and toast reporting on failure. **What nobody wrote:** a query key, a loading flag, a rollback snapshot, a hook, or an injected parameter type.

### The other file names

A new concern is a new file beside the others:

| File                  | What it declares                                                                          | Example                                                                                      |
| --------------------- | ----------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `state.ts`            | The flow, as a statechart that reads like its requirements.                               | [product editor](src/components/app/routes/products/routes/%3Aid/routes/edit/state.ts)       |
| `forms/<name>/`       | Defaults and Effect Schema; native inputs mark themselves with `field`.                   | [sign-in form](src/components/app/components/session/components/panel/forms/sign-in)         |
| `acl.ts`              | Whether the folder's actions are allowed. Descendants read `acl.allowed`.                 | [orders](src/components/app/routes/orders/acl.ts)                                            |
| `shortcuts.ts`        | Keys the folder answers; the command palette lists them automatically.                    | [catalogue](src/components/app/routes/products/shortcuts.ts)                                 |
| `placeholder.tsx`     | What shows while a read waits.                                                            | [catalogue](src/components/app/routes/products/placeholder.tsx)                              |
| `error.tsx`           | What shows when a read fails, with retry in place.                                        | [catalogue](src/components/app/routes/products/error.tsx)                                    |
| `i18n/<locale>.json`  | A translation, type-checked against `i18n.ts` and its ICU arguments.                      | [editor, pt-BR](src/components/app/routes/products/routes/%3Aid/routes/edit/i18n/pt-br.json) |
| `style/skins/<name>/` | Folder-owned CSS for one skin: `default`, `dark` (only where different), or `broadsheet`. | [product row](src/components/app/routes/products/components/product-row/style/skins)         |
| `mocks.ts`            | Variations of the component's inputs; the workshop builds a story from each.              | [product row](src/components/app/routes/products/components/product-row/mocks.ts)            |

Services in [`src/services/`](src/services) export operations that receive their clients; clients in [`src/clients/`](src/clients) wrap one transport. See the [framework guide](framework/readme.md) for every layer and [Your first feature](framework/guide.md) for seven tested walkthroughs.

## Verification and scorecard

When a human or an agent reaches for a hook in `src/`, the build and type checker both refuse it and give the exact repair:

```tsx
import { useNavigation } from "react-router";

export default () => <div aria-busy={useNavigation().state !== "idle"} />;
// Error: Read routes.navigation in the layer's parameter.
```

Repaired:

```tsx
export default ({
  routes: {
    navigation: { state },
  },
}) => <div aria-busy={state === "idle" ? undefined : true} />;
```

Both versions live in [Your first feature](framework/guide.md) and are compiled by a test. The same determinism applies to performance, static quality, and cross-browser coverage.

[![Rendering efficiency: 10/10](https://img.shields.io/badge/rendering_efficiency-10%2F10-2da44e)](perf/scorecard.md)
[![Browser performance: 10/10](https://img.shields.io/badge/browser_performance-10%2F10-2da44e)](perf/scorecard.md)
[![Code quality and coverage: 10/10](https://img.shields.io/badge/code_quality_%26_coverage-10%2F10-2da44e)](perf/scorecard.md)
[![Mobile Lighthouse (applied): 95/100](https://img.shields.io/badge/Lighthouse_mobile_%28applied%29-95%2F100-2da44e)](perf/scorecard.md)
[![Report LCP (applied): 2.43s](https://img.shields.io/badge/Report_LCP_%28applied%29-2.43s-2da44e)](perf/scorecard.md)
[![React Doctor: 0 findings](https://img.shields.io/badge/React_Doctor-0_findings-2da44e)](perf/scorecard.md)

_The badges at the top of this page (`CI`, `Flake hunt`, `License`) update live from GitHub. The metric ribbons above reflect the latest full audit on `main` ([`1220054c`](https://github.com/fernandocamargo/framework-demo/commit/1220054cbfa7314d36886f8fbaae99e378b98517))._

### How the score ranges work

Nothing here is graded subjectively. Stockroom uses three **0–10** binary rubrics (`0` or `1` per check — no partial credit, no retries, no skipped tests, no inline ESLint disable directives) and reports **Lighthouse** separately on its own **0–100** scale using **applied DevTools throttling** over local **HTTP/2 + gzip** (median of three runs with a healthy fixture WebSocket):

- **Rendering efficiency (`0–10`):** Five strict-zero render assertions (unchanged consumer commits, discarded calls, post-startup unmounts, unchanged same-page Report wrappers, and React commits during a traced 80-keystroke editor burst), normalized to 10.
- **Browser performance (`0–10`):** Those five render checks plus five real-browser assertions (12/12 three-engine native search aborts, 9/9 live-trades rates-node retention, live-trades mobile CLS ≤ 0.10, applied mobile Report LCP ≤ 2,500 ms, and applied TBT ≤ 200 ms).
- **Code quality and regression coverage (`0–10`):** Ten checks spanning zero-warning linting and formatting, TypeScript + compiled-transform verification, repository invariants and build, Node and Vitest suites, first-try three-engine E2E and Storybook runs, zero static React Doctor warnings, zero identical default/dark skin pairs, and zero loaded skins misclassified as dead.

| Score                                |                    Target | Dec 10 baseline (`b1109af0`) | Audited `main` (`1220054c`) |
| ------------------------------------ | ------------------------: | ---------------------------: | --------------------------: |
| Rendering efficiency                 |                     10/10 |                         8/10 |                   **10/10** |
| Browser performance                  |                     10/10 |                         7/10 |                   **10/10** |
| Code quality and regression coverage |                     10/10 |                         7/10 |                   **10/10** |
| Report applied mobile Lighthouse     | ≥ 90/100 (LCP ≤ 2,500 ms) |        89/100 (3,008 ms LCP) |   **95/100 (2,425 ms LCP)** |

See **[`perf/scorecard.md`](perf/scorecard.md)** for the full 20-point binary ledger, exact per-check results, and local reproduction commands.

### Measurement and verification toolchain

Every tool below runs from pinned versions in repository scripts or CI workflows, with telemetry disabled where supported:

| Area                                         | Tools and Web Platform APIs                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | What they enforce                                                                                                                                                                                                                                                                                                                                                             |
| -------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Core Web Vitals & loading                    | [`web-vitals`](https://github.com/GoogleChrome/web-vitals) 6 (`onLCP`, `onINP`, `onCLS`) · [Lighthouse](https://developer.chrome.com/docs/lighthouse) 13 (`h2-gzip`, applied DevTools throttling)                                                                                                                                                                                                                                                                                                                                                                 | Field-equivalent LCP, INP, and CLS in development (`src/main.tsx`) plus reproducible 3-run applied mobile Lighthouse audits on `/report` (`2,425 ms` LCP, `0 ms` TBT, `0.0003` CLS).                                                                                                                                                                                          |
| Web Platform performance APIs & traces       | [Long Animation Frames (LoAF)](https://developer.mozilla.org/en-US/docs/Web/API/PerformanceLongAnimationFrameTiming) · [Event Timing](https://developer.mozilla.org/en-US/docs/Web/API/PerformanceEventTiming) · [Layout Instability](https://developer.mozilla.org/en-US/docs/Web/API/LayoutShift) · [LCP](https://developer.mozilla.org/en-US/docs/Web/API/LargestContentfulPaint) · Chrome DevTools Protocol (CDP)                                                                                                                                             | [`perf/frames.mjs`](perf/frames.mjs) measures frames > 50 ms, forced style/layout stacks, and interaction latency with zero React instrumentation; CDP traces verify zero commits during an 80-keystroke editor burst.                                                                                                                                                        |
| React diagnostics & render profiling         | [React Doctor](https://github.com/millionco/react-doctor) (`0.9.23`) · React `<Profiler>` & fiber recorder ([`perf/gate.mjs`](perf/gate.mjs), [`perf/cycles.mjs`](perf/cycles.mjs), [`perf/recorder.js`](perf/recorder.js))                                                                                                                                                                                                                                                                                                                                       | [`perf/doctor.mjs`](perf/doctor.mjs) runs React Doctor's static scan (`--blocking warning`, telemetry off) and CDP runtime trace scan; `perf/gate.mjs` enforces zero wasted commits, discarded calls, and post-startup unmounts across 54 runs in 3 engines.                                                                                                                  |
| Linters, Rust type-aware rules & formatting  | [Oxlint](https://oxc.rs/docs/guide/usage/linter) 1.96 · [`@cloudflare/oxlint-config`](https://github.com/cloudflare/oxlint-config) · [`tsrs`](https://github.com/oxc-project/tsrs) · [`anti-slop`](tools/oxlint/anti-slop/upstream.md) · [ESLint](https://eslint.org/) 10 · [`typescript-eslint`](https://typescript-eslint.io/) · [`eslint-plugin-react-hooks`](https://react.dev/reference/eslint-plugin-react-hooks) (React Compiler rules) · [`eslint-plugin-perfectionist`](https://perfectionist.dev/) · [oxfmt](https://oxc.rs/docs/guide/usage/formatter) | Zero-warning linting across Oxlint (312 rules including Cloudflare's preset, Rust type-aware checks via `tsrs`, and 11 `anti-slop` / Effect rules) and ESLint (`noInlineConfig: true`, React Compiler hook rules, and 9 custom `framework/*` AST rules), locked against silent weakening by [`strictness.test.mjs`](tools/oxlint/strictness.test.mjs).                        |
| Compiler, CSS, dead code & supply chain      | [TypeScript](https://www.typescriptlang.org/) 5.9 + framework TS plugin · [Lightning CSS](https://lightningcss.dev/) & [PostCSS](https://postcss.org/) · [Knip](https://knip.dev/) 6 + [`framework/cli/dead.ts`](framework/cli/dead.ts) · [`lockfile-lint`](https://github.com/lirantal/lockfile-lint)                                                                                                                                                                                                                                                            | Injected layer types and compiled-transform hook linting (`check:transforms`, 705 modules), folder-scoped CSS ownership (`check:styles`), XState initial-entry purity (`check:initial-entry`), colocated state tests (`check:state-tests`), path/reference/image-pin checks, mount-graph dead-code tracking (`dead`), and HTTPS npm lockfile verification (`check:lockfile`). |
| Multi-engine browser, a11y & semantic markup | [Playwright](https://playwright.dev/) 1.65 (`mcr.microsoft.com/playwright:v1.65.2-noble`) · [Storybook](https://storybook.js.org/) 11 + `@storybook/addon-vitest` + `@vitest/browser-playwright` + `@storybook/addon-a11y` (axe-core) · Schema.org `30.1` microdata validator ([`framework/microdata/`](framework/microdata)) · [Vitest](https://vitest.dev/) 5 · [Testing Library](https://testing-library.com/) · [MSW](https://mswjs.io/) 3 · Node `node:test`                                                                                                 | 161 E2E specs (483 runs per push, 2,415 nightly) and 158 auto-generated stories (474 runs across 9 shards) in Chromium, Firefox, and WebKit, Storybook-to-app computed-style parity (`npm run parity`), live DOM Schema.org microdata validation (`e2e/microdata.spec.ts`), 566 Vitest unit tests, and 774 Node framework tests.                                              |

### Automated execution cadence

- **Every push and pull request ([`.github/workflows/ci.yml`](.github/workflows/ci.yml)):** `classify` routes app and framework changes through 21 parallel jobs (`check`, 4× `framework-tests`, 9× `stories`, 3× `e2e`, `renders`, `dead-code`) behind one required `ci-gate`. Standalone article edits under `public/` run `static-check` (failing open to full CI if ambiguous). Releases land on a `ci/` branch first and move to `main` (`pages` + GitHub Pages `deploy`) only when `ci-gate` is green.
- **Every night ([`.github/workflows/flake-hunt.yml`](.github/workflows/flake-hunt.yml)):** Runs all 161 E2E specs five times in Chromium, WebKit, and Firefox (`--repeat-each=5`, 2,415 browser runs, zero retries) and retains traces on any failure.
- **Deterministic release audits:** `npm run doctor`, `npm run perf:frames`, `npm run parity`, and the HTTP/2 + gzip applied-throttling Lighthouse, live-trades replay, native-search-abort, and 80-keystroke CDP editor trace suite verify every point in [`perf/scorecard.md`](perf/scorecard.md).

## The stack

| Area           | Libraries                                                                                                                                                                                                                                                                                                                        |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Rendering      | [React](https://react.dev/) 19.3 with [React Compiler](https://react.dev/learn/react-compiler) · [React Router](https://reactrouter.com/) 8 · [React Aria Components](https://react-spectrum.adobe.com/react-aria/)                                                                                                              |
| Data and state | [TanStack Query](https://tanstack.com/query/latest) 5 · [XState](https://stately.ai/docs/xstate) 5 · [Redux Toolkit](https://redux-toolkit.js.org/) 2 · [React Hook Form](https://react-hook-form.com/) 7 · [Effect](https://effect.website/) Schema                                                                             |
| Across the app | [FormatJS](https://formatjs.github.io/) for messages · [OpenFeature](https://openfeature.dev/) for flags · [react-error-boundary](https://github.com/bvaughn/react-error-boundary) · [TanStack Hotkeys](https://tanstack.com/hotkeys/latest)                                                                                     |
| Clients        | One transport per client folder: platform `fetch` and `WebSocket`, plus [axios](https://axios-http.com/), [Apollo Client](https://www.apollographql.com/docs/react/), [tRPC](https://trpc.io/), [Socket.IO](https://socket.io/), [MQTT.js](https://github.com/mqttjs/MQTT.js), and [Firebase](https://firebase.google.com/docs). |
| Build          | [Vite](https://vite.dev/) 8 · [TypeScript](https://www.typescriptlang.org/) 5.9 · the framework's Vite plugin and TypeScript plugin                                                                                                                                                                                              |
| Checks         | Full static, browser, profiling, accessibility, microdata, and vitals toolchain listed in [Verification and scorecard](#measurement-and-verification-toolchain).                                                                                                                                                                 |

## Principles

1. **The consumer's code comes first.** Start from the code a screen should contain. Derive the implementation from it.
2. **The folder is the API.** Names are the wiring. A new concern is a new file beside the others.
3. **No hooks in your code.** Ask for a value by name. The build supplies it.
4. **We do not reinvent the wheel.** The platform first, then a maintained library. The framework is the glue.
5. **Flows are charts**, not effects. A chart can be read, tested and diffed.
6. **The diff is the decision.** If a reviewer has to read plumbing, the framework has failed.

## Run it locally

Use Node 24, as CI does. Use macOS, Linux, or WSL (route folders such as `routes/:id` contain a colon, which Git for Windows cannot check out).

```sh
npm ci
npm run dev        # http://localhost:5180
npm run check      # All 11 static gates, 774 framework tests, 566 unit tests, production build
npm run perf:gate  # 54-run render gate across Chromium, WebKit, and Firefox
npm run e2e        # 161 Playwright E2E specs against the production build
```

The dev server reads live public data: [DummyJSON](https://dummyjson.com/) for the back office (writes are acknowledged but not persisted), Frankfurter FX rates and Kraken public trades on `/report`, and Helsinki HSL trams (MQTT) plus EMSC earthquakes on `/observatory`. End-to-end tests serve fixed fixtures instead.

To show satellite imagery for earthquakes on `/observatory`, create a public Mapbox token (`styles:tiles` scope, restricted to `http://localhost:5180`), set `VITE_MAPBOX_TOKEN` in `.env.local`, and restart Vite ([Mapbox token restrictions](https://docs.mapbox.com/accounts/guides/tokens/#url-restrictions)).

Data credits: [NASA Blue Marble imagery](https://commons.wikimedia.org/wiki/File:Land_ocean_ice_2048.jpg) (CC BY-SA 3.0) · [EMSC SeismicPortal](https://www.seismicportal.eu/realtime.html) (CC BY 4.0) · [City of Helsinki, City Survey Services](https://www.hel.fi/en/decision-making/information-on-helsinki/maps-and-geospatial-data/make-better-use-of-geospatial-data/open-geographic-data) (CC BY 4.0) · [HSL high-frequency vehicle positions](https://digitransit.fi/en/developers/apis/5-realtime-api/vehicle-positions/high-frequency-positioning/) · [Countries GraphQL](https://github.com/trevorblades/countries).

<details>
<summary>All scripts and repository conventions</summary>

| Script                                   | What it does                                                                                                                                                                             |
| ---------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run dev`                            | The dev server, on port 5180.                                                                                                                                                            |
| `npm run build`, `npm run preview`       | The production build, and a server for it on port 5181.                                                                                                                                  |
| `npm run check`, `npm run check:static`  | All 11 static gates (lockfile, initial-entry, styles, state tests, references, Playwright image pin, ESLint, Oxlint, oxfmt, typecheck, transforms), plus unit/framework tests and build. |
| `npm run typecheck`                      | Writes folder declarations and stories, then runs TypeScript with the framework's plugin and convention checks.                                                                          |
| `npm run test`                           | Node's test runner for framework/tooling (`test:framework`) and Vitest for app/runtime (`test:unit`).                                                                                    |
| `npm run lint`, `npm run lint:slop`      | ESLint with path checks (`--max-warnings=0`). Oxlint with warnings denied.                                                                                                               |
| `npm run format`, `npm run format:check` | Fixes what ESLint and Oxlint can fix, then formats or checks with oxfmt.                                                                                                                 |
| `npm run e2e`                            | Builds, serves, and runs E2E tests (Chromium locally; set `WEBKIT` or `FIREFOX` to add engines; run `npx playwright install chromium` once).                                             |
| `npm run perf:gate`                      | The 54-run render gate across Chromium, WebKit, and Firefox.                                                                                                                             |
| `npm run perf`, `npm run perf:frames`    | Render counts and Long Animation Frame / Event Timing / forced-layout measurements for one flow. See [`perf/readme.md`](perf/readme.md).                                                 |
| `npm run doctor`                         | Static React Doctor scan (`0.9.23`, telemetry off, blocking on warnings); pass `runtime` for the CDP trace scan.                                                                         |
| `npm run storybook`                      | The workshop, on port 6006.                                                                                                                                                              |
| `npm run test-storybook`                 | Renders all 158 generated stories across Chromium, WebKit, and Firefox.                                                                                                                  |
| `npm run parity`                         | Compares computed styles between the production build and static Storybook across all three engines.                                                                                     |
| `npm run framework:explain`              | The framework's command-line explainer.                                                                                                                                                  |
| `npm run dead`                           | Knip plus the framework's mount-graph dead-code report.                                                                                                                                  |

Repository conventions:

- File and folder names are lower case, except agent instruction files (`AGENTS.md`, `CLAUDE.md`, `SKILL.md`), enforced by `npm run lint:paths`.
- In `src/` and `framework/`, relative imports point only into the same folder or below; use `@/` across folders.
- In `src/` and `framework/`, module-scope declarations are exported.

</details>

## Smaller models

The hypothesis: with so few choices left, a smaller and cheaper model can do much of the feature work of a medium to complex web application, while larger models write the specification and review the result. It is a hypothesis. Here is what was measured so far.

**Claude Haiku 5.5, November 2026.** Five demo features built from briefs (on the November version of the repo):

- Seven runs of Haiku 5.5 wrote 84.7% of the added lines; Sonnet 5.5 wrote 9.5%; Opus 5.5 wrote the last 5.8% afterwards, mostly two framework additions.
- Fable 5.2 wrote the briefs, and Opus 5.5 reviewed every change before it landed. Briefs and supervision were not free: larger models wrote 58% as many output tokens and read twice as much cached input.
- Four of seven runs passed every check on first report; three stopped at a failing test and asked as instructed; all seven passed every check and E2E test in Chromium and WebKit by final report.

**Open-weight models on one Mac, December 2026.** Small tasks (8 to 20 lines in 1 to 5 files, on current code; logs not public yet):

- Four of five runs of Qwen3-Coder 30B passed `npm run check` when given an exact step-by-step specification (two as written, two after project fixers); four of eight passed overall.
- On a larger feature, the model passed its unit tests but failed E2E across all three browsers and `npm run check` after missing a documented handler contract.
- `gpt-oss 20B`, without a step-by-step specification, passed zero of three tries.
- Models reported success even when the check failed. Only the checks count.

These are small samples. Details live in the [explainer](https://fernandocamargo.github.io/framework-demo/explainer/), the [authorship essay](https://fernandocamargo.github.io/framework-demo/authorship/), and the November tag [`2026-11-17`](https://github.com/fernandocamargo/framework-demo/tree/2026-11-17).

## Known gaps and open questions

This is a working draft, not a published library.

**Known gaps:**

- After a change of language, a route's read can still receive the earlier language's client.
- WebKit can keep a failed lazy chunk failed; the fallback is navigating to another page.
- Flags come from an in-memory provider per tab; changes in one tab do not push to others.
- Workshop controls for service responses are planned, not built.
- Tests and ESLint do not load the TypeScript plugin; test files get injected types only through `npm run typecheck`.

**Open questions:**

- How should an unsaved draft block Back, links, and redirects?
- What is the telemetry interface? It is not designed yet.
- What are the contracts for aborting and intercepting requests?
- What does offline use support, and should these folders have a server-side counterpart?

## Partnerships and contact

Tokens and compute would let the model trials run at scale and train an open model on checked examples. Teams wanting to test the framework on a real application — or engineers wanting to critique any part of it — are welcome.

- Email: [camargodelbuono@gmail.com](mailto:camargodelbuono@gmail.com)
- LinkedIn: [fernandocamargodelbuono](https://www.linkedin.com/in/fernandocamargodelbuono)
- GitHub: [fernandocamargo](https://github.com/fernandocamargo)

## License

[Apache License 2.0](license). Copyright 2026 Fernando Camargo Del Buono. Images credited in [Run it locally](#run-it-locally) keep their own licenses.
