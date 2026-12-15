# Fragments, not plumbing

[![CI](https://github.com/fernandocamargo/framework-demo/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/fernandocamargo/framework-demo/actions/workflows/ci.yml)
[![Flake hunt](https://github.com/fernandocamargo/framework-demo/actions/workflows/flake-hunt.yml/badge.svg)](https://github.com/fernandocamargo/framework-demo/actions/workflows/flake-hunt.yml)
[![Browsers: Chromium · Firefox · WebKit](https://img.shields.io/badge/browsers-Chromium%20%C2%B7%20Firefox%20%C2%B7%20WebKit-0969da)](#scorecard-and-toolchain)
[![Hooks in src/: 0](https://img.shields.io/badge/hooks_in_src%2F-0-2da44e)](#the-idea-in-three-code-blocks)
[![License](https://img.shields.io/github/license/fernandocamargo/framework-demo?color=0969da)](license)

[![Rendering efficiency: 10/10](https://img.shields.io/badge/rendering_efficiency-10%2F10-2da44e)](#scorecard-and-toolchain)
[![Browser performance: 10/10](https://img.shields.io/badge/browser_performance-10%2F10-2da44e)](#scorecard-and-toolchain)
[![Code quality and coverage: 10/10](https://img.shields.io/badge/code_quality_%26_coverage-10%2F10-2da44e)](#scorecard-and-toolchain)
[![Mobile Lighthouse (applied): 94/100](https://img.shields.io/badge/Lighthouse_mobile_%28applied%29-94%2F100-2da44e)](#scorecard-and-toolchain)
[![Report LCP (applied): 2.41s](https://img.shields.io/badge/Report_LCP_%28applied%29-2.41s-2da44e)](#scorecard-and-toolchain)

A React framework where product code calls **zero hooks**. Each screen is a folder of small files; you destructure what a file needs (`data`, `state`, `forms`, `acl`, `flags`, `i18n`, `handlers`, `pending`), and a Vite + TypeScript plugin generates the React Router, TanStack Query, XState, React Hook Form, and Redux wiring at build time.

**[Live demo](https://fernandocamargo.github.io/framework-demo/)** · **[Workshop (Storybook)](https://fernandocamargo.github.io/framework-demo/storybook/)** · **[Figma Design System](https://www.figma.com/design/bfAYytVXahbZ24LNmKnnwr)** · **[Explainer](https://fernandocamargo.github.io/framework-demo/explainer/)** · **[Manifesto](https://fernandocamargo.github.io/framework-demo/manifesto/)** · **[Framework guide](https://github.com/everything-dies/death-by-a-thousand-cuts/blob/main/framework/readme.md)** · **[Scorecard](perf/scorecard.md)**

---

## The idea in three code blocks

### 1. Ask by name — no hooks, no cache keys, no `useEffect`

From [`product-row/`](src/components/app/routes/products/components/product-row):

```ts
// async.ts — bind a service operation (no client import, no query key)
export const setStock =
  ({
    services: {
      products: { setStock },
    },
  }) =>
  (id: number, stock: number) =>
    setStock({ id, stock });
```

```ts
// handlers.ts — return the write promise; `pending.addOne` is tracked automatically
export const addOne =
  ({ async: { setStock }, id, stock: { count } }) =>
  () =>
    setStock(id, count + 1);
```

```tsx
// render.tsx — destructure injected inputs; zero hooks, full TypeScript inference
export default ({
  acl: { allowed },
  flags: { stockCount },
  handlers: { addOne },
  i18n: { add, edit, stock: describe },
  pending: { addOne: adding },
  stock: { count, level },
}) => (
  <>
    <data value={count}>{describe({ count, level })}</data>
    {stockCount && (
      <Button isPending={adding} onPress={addOne} type="button">
        + {add}
      </Button>
    )}
    {allowed && <Link to="edit">{edit}</Link>}
  </>
);
```

```ts
// src/services/products/writes.ts — declare which reads a write touches (type-checked)
{
  operation: setStock,
  reads: [
    { operation: search, update: replace },
    { operation: get, update: revise },
  ],
}
```

Result across 68 component folders in `src/` with **0 hooks**: optimistic updates in list and detail views, per-button `pending`, rollback on rejection, targeted revalidation, toast errors, permission gating, feature flags, and typed ICU messages.

### 2. Reach for a hook — the compiler stops you and names the fix

```text
✗ framework/consumer-hook: Read routes.navigation in the layer's parameter.
```

```diff
- import { useNavigation } from "react-router";
-
- export default () => <div aria-busy={useNavigation().state !== "idle"} />;
+ export default ({
+   routes: {
+     navigation: { state },
+   },
+ }) => <div aria-busy={state === "idle" ? undefined : true} />;
```

### 3. Ship a workflow change in `+4 −1` lines

Request on the product editor: _"Somebody else changed the product while I was editing. Pressing Close discards my draft — ask first."_

```mermaid
stateDiagram-v2
  editing --> conflict : save [isConflict]
  conflict --> overwriting : keepMine
  conflict --> editing : takeTheirs
  conflict --> confirmingDiscard : close [isDirty]
  confirmingDiscard --> editing : keepEditing
  confirmingDiscard --> [*] : discard
```

In [`edit/state.ts`](src/components/app/routes/products/routes/%3Aid/routes/edit/state.ts) _(illustrative diff on the live file)_:

```diff
       conflict: {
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

- **Changed:** `state.ts` (+ one case in [`state.test.ts`](src/components/app/routes/products/routes/%3Aid/routes/edit/state.test.ts), run with no React mount and no network).
- **Untouched:** markup, handlers, keyboard shortcuts, translations, cache keys, loading flags, effects.

---

## The demo app: Stockroom

<p>
  <a href="https://fernandocamargo.github.io/framework-demo/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset=".github/assets/stockroom-report-dark.png" />
      <img alt="Stockroom — Exchange rates report with live BTC/USD trades" src=".github/assets/stockroom-report-light.png" width="100%" />
    </picture>
  </a>
</p>

Stockroom consumes [`@everything-dies/death-by-a-thousand-cuts`](https://github.com/everything-dies/death-by-a-thousand-cuts) from npm. The package is also published as `@everything-dies/dbatc` and `@everything-dies/dba1000c`. The name evokes [Creeping normality](https://en.wikipedia.org/wiki/Creeping_normality) and Naked City’s [_Leng Tch'e_](<https://en.wikipedia.org/wiki/Leng_Tch%27e_(album)>).

Stockroom’s features live in [`src/`](src): **Report** (`/report`, Frankfurter FX rates, Countries GraphQL, live Kraken WebSocket trades) · **Products & Stock** (`/products`, `/stock`, search, optimistic stock edits, conflict-safe editor, bulk pricing) · **Orders** (`/orders`, ACL + cancellation-safe reads) · **Maps / Observatory** (`/observatory`, HSL trams over MQTT + EMSC earthquakes).

---

## How the build wires a folder

```mermaid
flowchart LR
  A["Component folder (plain files, zero hooks)"] --> B["Vite plugin + TypeScript plugin"]
  B --> C["React 19 + Compiler · Router · Query · XState · RHF · Redux"]
  B --> D["IDE types + compile-time convention checks"]
```

No runtime magic: Vite reads destructured parameters and emits standard hook calls compiled under **React Compiler** and **Fast Refresh**; the [TypeScript language-service plugin](https://github.com/everything-dies/death-by-a-thousand-cuts) computes exact parameter types for your editor and `npm run typecheck`.

| You write                  | The build wires (zero hooks in `src/`)                                                       |
| -------------------------- | -------------------------------------------------------------------------------------------- |
| `async.ts` + `writes.ts`   | TanStack Query keys, optimistic cache updates, rollback, revalidation, error toasts          |
| `handlers.ts`              | Stable callbacks + automatic `pending.<name>` busy flags                                     |
| `state.ts`                 | XState actor + live `acl`, `flags`, `props` + bound `state.events.*` dispatchers             |
| `forms/<name>/`            | React Hook Form + Effect Schema validation + native `field` wiring + typed `FieldError` keys |
| `i18n.ts` + `style/skins/` | Compiled FormatJS ICU functions + folder-scoped CSS with lazy skin switching                 |

> [!TIP]
> In VS Code, accept **Use Workspace Version** for TypeScript ([`.vscode/`](.vscode)) so injected parameter types, completions, and convention errors load live in the editor.

### Folder contract

Every concern is a filename beside the others:

| File                  | Declares                                                                                               | Example                                                                                      |
| --------------------- | ------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------- |
| `types.ts`            | Props passed by parent                                                                                 | [product row](src/components/app/routes/products/components/product-row/types.ts)            |
| `props.ts`            | Pure transform preparing values for `render.tsx`                                                       | [product row](src/components/app/routes/products/components/product-row/props.ts)            |
| `async.ts`            | Reads (exposed as `data` / `routes.data`) and writes (`async.<name>`)                                  | [product row](src/components/app/routes/products/components/product-row/async.ts)            |
| `handlers.ts`         | Event handlers with automatic `pending.<name>` tracking                                                | [product row](src/components/app/routes/products/components/product-row/handlers.ts)         |
| `state.ts`            | XState flow (`state.events.*` dispatchers, live `acl`/`flags`/`props`)                                 | [product editor](src/components/app/routes/products/routes/%3Aid/routes/edit/state.ts)       |
| `forms/<name>/`       | Defaults + Effect Schema (`field` native inputs, typed `FieldError` keys)                              | [sign-in form](src/components/app/components/session/components/panel/forms/sign-in)         |
| `acl.ts`              | Permission rule; descendants read `acl.allowed`                                                        | [orders](src/components/app/routes/orders/acl.ts)                                            |
| `shortcuts.ts`        | Keyboard shortcuts listed in the command palette (<kbd>⌘</kbd>+<kbd>K</kbd>)                           | [catalogue](src/components/app/routes/products/shortcuts.ts)                                 |
| `i18n.ts` + `<loc>`   | Source messages + translations checked against ICU arguments                                           | [editor, pt-BR](src/components/app/routes/products/routes/%3Aid/routes/edit/i18n/pt-br.json) |
| `style/skins/<name>/` | Folder-scoped CSS (`default`, `saas`, and `atelier`, each with light and dark modes)                   | [product row](src/components/app/routes/products/components/product-row/style/skins)         |
| `placeholder.tsx`     | Loading view while a read suspends                                                                     | [catalogue](src/components/app/routes/products/placeholder.tsx)                              |
| `error.tsx`           | Error fallback with in-place retry                                                                     | [catalogue](src/components/app/routes/products/error.tsx)                                    |
| `mocks.ts`            | Prop variations; Storybook auto-generates 160 folder stories (+ 2 check stories) with zero story files | [product row](src/components/app/routes/products/components/product-row/mocks.ts)            |

<details>
<summary>Full <code>product-row/</code> source (<code>types.ts</code>, <code>props.ts</code>, <code>i18n.ts</code>, <code>render.tsx</code>)</summary>

```ts
// types.ts
import type { Product } from "@/services/products/types";

export type Props = { product: Product; query?: string };
```

```ts
// props.ts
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

```ts
// i18n.ts
export default {
  add: "Add one to stock",
  edit: "Edit",
  rated: "Rated {rating}",
  remove: "Remove one from stock",
  stock:
    "{level, select, out {Out of stock} low {Low: {count, number} left} other {{count, number} in stock}}",
};
```

```tsx
// render.tsx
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

See the [framework guide](https://github.com/everything-dies/death-by-a-thousand-cuts/blob/main/framework/readme.md) for every layer (`framework/ui`, `framework/session`, `framework/flags`, `framework/testing`) and [Your first feature](https://github.com/everything-dies/death-by-a-thousand-cuts/blob/main/framework/guide.md) for seven compiled walkthroughs.

---

## Testing philosophy: E2E-first, Deterministic Simulation Testing (DST), and local signoff

Product UI behavior is verified in **real browsers**, not jsdom provider soups:

- **Zero `@testing-library/react` in `src/`** (enforced by ESLint `no-restricted-imports` in [`eslint.config.mjs`](eslint.config.mjs)). Consumer unit tests under `src/` stay pure, zero-DOM, and sub-millisecond: XState statecharts (`state.test.ts`), Effect schemas, math/URL/ACL helpers, and service/client protocol logic. This keeps browser E2E laser-focused on real UI, cookie, routing, focus, and network behavior.
- **Deterministic Simulation Testing ([`e2e/dst/`](e2e/dst)):** Inspired by TigerBeetle's DST / VOPR discipline, every DST spec drives the **unmodified production `dist/` bundle** through a worker-scoped in-process loopback HTTP server ([`simulator.ts`](e2e/dst/simulator.ts)) — zero Playwright `page.route()` IPC tax on `/api/*`, real `HttpOnly` `Set-Cookie` jars across Chromium/Firefox/WebKit, real `ky` retries, and zero live external network calls:
  - **Exhaustive backend-outcome matrices** ([`auth-matrix.spec.ts`](e2e/dst/auth-matrix.spec.ts), [`editor-matrix.spec.ts`](e2e/dst/editor-matrix.spec.ts), [`mutations-matrix.spec.ts`](e2e/dst/mutations-matrix.spec.ts)): systematically assert how the UI responds to `200`, malformed `200` payloads (Effect Schema rejection), `400`, `401 → refresh → replay`, `401 → 401` guest convergence, blocked cookies, `403`, `429`, `500`, connection aborts, slow double-submit barriers, RBAC enforcement, and deterministic out-of-order responses (`stale` arriving after `newer`).
  - **Seeded browser explorer** ([`explorer.spec.ts`](e2e/dst/explorer.spec.ts)): driven by a 32-bit `xoshiro128**` PRNG ([`prng.ts`](e2e/dst/prng.ts)) that also pins `Math.random()` inside the page. Any failure emits a one-command replay (`SEED=<n> npx playwright test --config playwright.dst.config.ts ...`) with the full request/fault tape.
  - **Continuous global invariants** ([`invariants.ts`](e2e/dst/invariants.ts)): asserted automatically after every step — zero uncaught `pageerror` or React invariant errors, zero stuck `aria-busy` / `data-pending` / `inert` locks, zero raw transport leaks in alerts/toasts, and zero privileged controls rendered for `guest` or `user` roles.
- **Local signoff first, server-enforced merge gates:** Run `npm run signoff` ([`tools/signoff.ts`](tools/signoff.ts)) locally before opening or merging a PR. It runs all static gates (including [`tools/check-route-e2e.ts`](tools/check-route-e2e.ts), which verifies every discovered route in `src/` is exercised by `e2e/` and forbids unconditional `test.skip` / `test.fixme`), pure unit tests, builds `dist/` **once**, and runs both `e2e/dst/` and full Chromium `e2e/` against that single pre-built bundle. Nobody can bypass local checks to land untested code: `main` is protected by a server-side GitHub Ruleset requiring pull requests and the `ci-gate` status check (no direct pushes or force-pushes), [`.github/CODEOWNERS`](.github/CODEOWNERS) guards CI workflows, lint configs, and DST invariants, PR CI runs a lean Chromium gate, and `merge_group` / `main` runs the full 3-engine matrix (`chromium`, `webkit`, `firefox`) plus the 54-run `perf:gate` before production deployment.

```sh
npm run signoff                          # Local pre-merge signoff (single build + static + unit + DST + E2E)
SIGNOFF_FULL=1 npm run signoff           # Full signoff including tooling tests + 54-run perf:gate
npm run dst                              # Run DST contract matrices + seeded explorer against existing dist/
SEED=20261215 npm run dst                # Replay an exact simulation seed deterministically
DST_SEEDS=20 DST_STEPS=25 npm run dst    # Deep local chaos exploration across 20 deterministic seeds
```

---

## Scorecard and toolchain

> [!IMPORTANT]
> **Binary scoring, zero drift.** The three `0–10` rubrics use strict `0`/`1` pass-fail thresholds (no partial credit, no skipped tests, no retries). `Lighthouse` stays on its own `0–100` scale using **applied DevTools throttling** over **HTTP/2 + gzip** (median of 3 runs, healthy fixture WebSocket). ESLint rejects inline disables (`noInlineConfig: true`), and [`tools/oxlint/strictness.test.mjs`](tools/oxlint/strictness.test.mjs) fails CI if any disabled rule or `tsconfig` check weakens.

| Score                                |                    Target | Progression (`b1109af0` → `cf8ed595`)[^1] | Status |
| ------------------------------------ | ------------------------: | ----------------------------------------: | :----: |
| Rendering efficiency                 |                     10/10 |                          8/10 → **10/10** |   ✓    |
| Browser performance                  |                     10/10 |                          7/10 → **10/10** |   ✓    |
| Code quality and regression coverage |                     10/10 |                          7/10 → **10/10** |   ✓    |
| Report applied mobile Lighthouse     | ≥ 90/100 (LCP ≤ 2,500 ms) | 89/100 (3,008 ms) → **94/100 (2,405 ms)** |   ✓    |

> [!NOTE]
> **Verified on 13 December 2026 (`cf8ed595`).** Every audit item raised on 11 December 2026 (`263df960`) is resolved and re-verified on `main` (CI run [`49151515084`](https://github.com/fernandocamargo/framework-demo/actions/runs/49151515084), 26/26 jobs green on attempt 1): live trades key rows by `trade_id` (`0.0349` median mobile CLS across 4 throttled batches), `npm run doctor` reports `0 findings, 4 ignored (reviewed)` with zero renames, `session.test.tsx` waits for the loaded panel (`608/608` unit tests), and applied mobile Lighthouse on the public page passes on both `/` (`95/100`, `2,444 ms` median LCP) and `/report` (`94/100`, `2,405 ms` median LCP; `95/100`, `2,352 ms` local HTTP/2+gzip), with every run below `2,500 ms`.

Full 20-point binary ledger and local reproduction commands: **[`perf/scorecard.md`](perf/scorecard.md)**.

### Measurement and verification toolchain

| Area                                   | Tools and Web Platform APIs                                                                                                                                                                                                                                                                                                                                                                                                                            | Enforced signal                                                                                                                                           |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Web Vitals & loading                   | [`web-vitals`](https://github.com/GoogleChrome/web-vitals) 6 (`onLCP`, `onINP`, `onCLS`) · [Lighthouse](https://developer.chrome.com/docs/lighthouse) 13 (`h2-gzip`, applied DevTools throttling)                                                                                                                                                                                                                                                      | Dev vitals in `src/main.tsx`; 3-run applied mobile audit on live `/report` (`2,405 ms` LCP, `0 ms` TBT, `0.0042` CLS) and `/` (`2,444 ms` LCP, `95/100`). |
| Web Platform perf APIs & traces        | [Long Animation Frames (LoAF)](https://developer.mozilla.org/en-US/docs/Web/API/PerformanceLongAnimationFrameTiming) · [Event Timing](https://developer.mozilla.org/en-US/docs/Web/API/PerformanceEventTiming) · [Layout Instability](https://developer.mozilla.org/en-US/docs/Web/API/LayoutShift) · [LCP](https://developer.mozilla.org/en-US/docs/Web/API/LargestContentfulPaint) · CDP                                                             | [`perf/frames.mjs`](perf/frames.mjs) long frames (> 50 ms) & forced-layout stacks; CDP 80-keystroke trace (`0` React commits).                            |
| React diagnostics & render profiling   | [React Doctor](https://github.com/millionco/react-doctor) (`0.9.23`, telemetry off) · React `<Profiler>` & fiber recorder ([`perf/gate.mjs`](perf/gate.mjs), [`perf/cycles.mjs`](perf/cycles.mjs))                                                                                                                                                                                                                                                     | Static `--blocking warning` scan (`0 findings, 4 ignored (reviewed)`) + CDP runtime scan; 54-run 3-engine gate (`0` wasted commits, discards, unmounts).  |
| Linters, Rust type-aware & format      | [Oxlint](https://oxc.rs/docs/guide/usage/linter) 1.96 (`@cloudflare/oxlint-config`, [`tsrs`](https://github.com/oxc-project/tsrs), [`anti-slop`](https://github.com/everything-dies/death-by-a-thousand-cuts)) · [ESLint](https://eslint.org/) 10 (`typescript-eslint`, React Compiler `eslint-plugin-react-hooks`, `perfectionist`, 9 `framework/*` AST rules) · [oxfmt](https://oxc.rs/docs/guide/usage/formatter)                                   | Zero warnings across 312 Oxlint rules + ESLint (`noInlineConfig: true`), locked by [`strictness.test.mjs`](tools/oxlint/strictness.test.mjs).             |
| Compiler, CSS, dead code & lockfile    | [TypeScript](https://www.typescriptlang.org/) 5.9 + TS plugin · [`check-transforms`](https://github.com/everything-dies/death-by-a-thousand-cuts) · [Lightning CSS](https://lightningcss.dev/) & [PostCSS](https://postcss.org/) · [Knip](https://knip.dev/) 6 + [`dead.ts`](https://github.com/everything-dies/death-by-a-thousand-cuts) · [`lockfile-lint`](https://github.com/lirantal/lockfile-lint)                                               | 731 compiled modules checked, folder CSS scoping (`check:styles`), XState entry purity, state-test parity, 0 dead skins, HTTPS npm.                       |
| Browser, a11y, microdata & unit suites | [Playwright](https://playwright.dev/) 1.65 (`mcr.microsoft.com/playwright:v1.65.2-noble`) · [Storybook](https://storybook.js.org/) 11 (`addon-vitest`, `@vitest/browser-playwright`, `addon-a11y`/axe-core) · Schema.org `30.1` [microdata validator](https://github.com/everything-dies/death-by-a-thousand-cuts) · [Vitest](https://vitest.dev/) 5 · [Testing Library](https://testing-library.com/) · [MSW](https://mswjs.io/) 3 · Node `node:test` | 163 E2E specs × 3 engines (`489` per push, `2,445` nightly), 162 stories × 3 engines (`486`), style `parity`, Stockroom unit and tooling suites.          |

**Automation:** [`.github/workflows/ci.yml`](.github/workflows/ci.yml) runs a lean Chromium gate on `pull_request` (no duplicate `push` runs on PR branches) and the full 3-engine matrix (`chromium`, `webkit`, `firefox`) + `e2e/dst/` + 54-run `renders` gate + Pages build and deploy once on `main` behind one required `ci-gate`; [`.github/workflows/flake-hunt.yml`](.github/workflows/flake-hunt.yml) runs E2E `--repeat-each=5` nightly across all 3 engines with zero retries.

---

## Stack & local run

| Layer          | Libraries                                                                                                                                                                                                                                                                 |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Rendering      | [React](https://react.dev/) 19.3 + [React Compiler](https://react.dev/learn/react-compiler) · [React Router](https://reactrouter.com/) 8 · [React Aria Components](https://react-spectrum.adobe.com/react-aria/)                                                          |
| Data & state   | [TanStack Query](https://tanstack.com/query/latest) 5 · [XState](https://stately.ai/docs/xstate) 5 · [Redux Toolkit](https://redux-toolkit.js.org/) 2 · [React Hook Form](https://react-hook-form.com/) 7 · [Effect](https://effect.website/) Schema                      |
| Cross-cutting  | [FormatJS](https://formatjs.github.io/) · [OpenFeature](https://openfeature.dev/) · [react-error-boundary](https://github.com/bvaughn/react-error-boundary) · [TanStack Hotkeys](https://tanstack.com/hotkeys/latest)                                                     |
| Clients        | `fetch`, `WebSocket`, [axios](https://axios-http.com/), [Apollo Client](https://www.apollographql.com/docs/react/), [tRPC](https://trpc.io/), [Socket.IO](https://socket.io/), [MQTT.js](https://github.com/mqttjs/MQTT.js), [Firebase](https://firebase.google.com/docs) |
| Build & checks | [Vite](https://vite.dev/) 8 · [TypeScript](https://www.typescriptlang.org/) 5.9 · [Verification toolchain](#measurement-and-verification-toolchain)                                                                                                                       |

> [!WARNING]
> Use **Node 24** on **macOS, Linux, or WSL**. Route folders such as `routes/:id` contain a colon, which native Git for Windows cannot check out.

```sh
npm ci
npm run dev        # http://localhost:5180 (live public APIs: DummyJSON, Frankfurter, Kraken, HSL MQTT, EMSC)
npm run signoff    # Local pre-merge signoff: static gates, unit tests, single build, DST matrices + explorer, E2E
npm run dst        # Blazing-fast Deterministic Simulation Testing (e2e/dst/) against existing dist/
npm run perf:gate  # 54-run render gate across Chromium, WebKit, and Firefox
npm run e2e        # Playwright E2E specs against the production build (fixed fixtures)
```

<details>
<summary>All scripts, Mapbox setup, data credits, and repository conventions</summary>

| Script                                   | What it does                                                                                                                                                                       |
| ---------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run dev`                            | Dev server on port 5180.                                                                                                                                                           |
| `npm run build`, `npm run preview`       | Production build and preview server on port 5181.                                                                                                                                  |
| `npm run check`, `npm run check:static`  | All static gates (lockfile, initial-entry, styles, state tests, route-E2E coverage, references, Playwright image pin, ESLint, Oxlint, oxfmt, typecheck, transforms), tests, build. |
| `npm run typecheck`                      | Generates folder declarations & stories, runs TypeScript with the framework plugin and convention checks.                                                                          |
| `npm run test`                           | `node --test` for consumer tooling (`test:tools`) and Vitest for the app (`test:unit`).                                                                                            |
| `npm run lint`, `npm run lint:slop`      | ESLint (`--max-warnings=0`) + path check; Oxlint (`--deny-warnings`).                                                                                                              |
| `npm run format`, `npm run format:check` | ESLint/Oxlint autofix + oxfmt format or check.                                                                                                                                     |
| `npm run e2e`                            | Builds, serves, and runs Playwright E2E (Chromium locally; set `WEBKIT`/`FIREFOX` for extra engines).                                                                              |
| `npm run dst`                            | Runs Deterministic Simulation Testing (`e2e/dst/` — backend outcome matrices + seeded chaos explorer) via loopback server against pre-built `dist/`.                               |
| `npm run signoff`                        | Local pre-merge signoff: `check:static`, `test:unit`, single fixture `dist/` build, `dst`, and Chromium `e2e` (`SIGNOFF_FULL=1` adds `test:tools` + `perf:gate`).                  |
| `npm run perf:gate`                      | 54-run render gate in Chromium, WebKit, and Firefox.                                                                                                                               |
| `npm run perf`, `npm run perf:frames`    | Render counts and LoAF / Event Timing / forced-layout profiling ([`perf/readme.md`](perf/readme.md)).                                                                              |
| `npm run doctor`                         | Static React Doctor scan (`0.9.23`, telemetry off, blocking on warnings); pass `runtime` for CDP trace scan.                                                                       |
| `npm run storybook`                      | Storybook workshop on port 6006.                                                                                                                                                   |
| `npm run test-storybook`                 | Renders all 162 stories across Chromium, WebKit, and Firefox.                                                                                                                      |
| `npm run parity`                         | Computed-style parity between production build and static Storybook across all 3 engines.                                                                                          |
| `npm run framework:explain`              | Framework CLI explainer.                                                                                                                                                           |
| `npm run dead`                           | Knip + framework mount-graph dead-code scan.                                                                                                                                       |

**Optional satellite imagery on `/observatory`:** create a public Mapbox token (`styles:tiles`, restricted to `http://localhost:5180`), set `VITE_MAPBOX_TOKEN` in `.env.local`, and restart Vite ([token restrictions](https://docs.mapbox.com/accounts/guides/tokens/#url-restrictions)).

**Repository conventions:** lowercase file/folder names (`npm run lint:paths`, except `AGENTS.md`, `CLAUDE.md`, `SKILL.md`); relative imports stay in-folder or below (`@/` across folders); module-scope declarations exported.

The [Stockroom Figma Design System](https://www.figma.com/design/bfAYytVXahbZ24LNmKnnwr) mirrors Storybook’s **Primitives → Compositions → Pages** taxonomy, adapted from [Figma Simple Design System (`figma/sds`)](https://github.com/figma/sds). The file also mirrors Stockroom’s semantic Light/Dark variables, OKLCH route paper stocks, typography and lift styles, and desktop screens.

**Data credits:** [NASA Blue Marble](https://commons.wikimedia.org/wiki/File:Land_ocean_ice_2048.jpg) (CC BY-SA 3.0) · [EMSC SeismicPortal](https://www.seismicportal.eu/realtime.html) (CC BY 4.0) · [City of Helsinki](https://www.hel.fi/en/decision-making/information-on-helsinki/maps-and-geospatial-data/make-better-use-of-geospatial-data/open-geographic-data) (CC BY 4.0) · [HSL vehicle positions](https://digitransit.fi/en/developers/apis/5-realtime-api/vehicle-positions/high-frequency-positioning/) · [Countries GraphQL](https://github.com/trevorblades/countries).

</details>

---

## Principles, model trials, and known gaps

**Principles:** Consumer's code first · The folder is the API · No hooks in your code · Platform and maintained libraries first · Flows are statecharts, not effects · The diff is the decision.

**Smaller-model trials**[^2]

- **Claude Haiku 5.5 (Nov 2026, 5 features):** Wrote 84.7% of added lines across 7 runs (Sonnet 5.5: 9.5%, Opus 5.5: 5.8% + review); 4/7 passed all checks on first report, 7/7 by final report (larger models used 58% as many output tokens for briefs/review).
- **Local open-weight models on one Mac (Dec 2026, 8–20 line tasks):** Qwen3-Coder 30B passed `npm run check` in 4/5 runs with step-by-step specs (4/8 overall); `gpt-oss 20B` passed 0/3 without step-by-step specs. Models reported success even when checks failed — only the checks count.

> [!NOTE]
> Working draft, not a published library. Known gaps: WebKit can retain a failed lazy chunk until navigating away; ESLint and test files do not load the TS plugin (`npm run typecheck` covers them). Open questions: abort/interceptor contracts, offline/SSR.

## Contact and license

Feedback, critiques, real-app trials, and compute for larger model runs are welcome: [camargodelbuono@gmail.com](mailto:camargodelbuono@gmail.com) · [LinkedIn](https://www.linkedin.com/in/fernandocamargodelbuono) · [GitHub](https://github.com/fernandocamargo).

[Apache License 2.0](license) — Copyright 2026 Fernando Camargo Del Buono.

[^1]: Row 1 badges (`CI`, `Flake hunt`, `License`) update live from GitHub. Row 2 scorecard and Lighthouse badges reflect the full verification of `main` at [`cf8ed595`](https://github.com/fernandocamargo/framework-demo/commit/cf8ed595e965d6ff2e8b863e0f04ff25e7b5d947) (13 December 2026), where **Rendering efficiency** normalizes points 1–5 of **Browser performance** to 10.

[^2]: Small samples. Details live in the [explainer](https://fernandocamargo.github.io/framework-demo/explainer/), the [authorship essay](https://fernandocamargo.github.io/framework-demo/authorship/), and the November tag [`2026-11-17`](https://github.com/fernandocamargo/framework-demo/tree/2026-11-17).
