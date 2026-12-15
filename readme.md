# Stockroom

[![CI](https://github.com/fernandocamargo/framework-demo/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/fernandocamargo/framework-demo/actions/workflows/ci.yml)
[![Flake hunt](https://github.com/fernandocamargo/framework-demo/actions/workflows/flake-hunt.yml/badge.svg)](https://github.com/fernandocamargo/framework-demo/actions/workflows/flake-hunt.yml)
[![Browsers: Chromium · Firefox · WebKit](https://img.shields.io/badge/browsers-Chromium%20%C2%B7%20Firefox%20%C2%B7%20WebKit-0969da)](#scorecard-and-verification-toolchain)
[![Hooks in src/: 0](https://img.shields.io/badge/hooks_in_src%2F-0-2da44e)](#built-on-death-by-a-thousand-cuts)
[![License](https://img.shields.io/github/license/fernandocamargo/framework-demo?color=0969da)](license)

[![Rendering efficiency: 10/10](https://img.shields.io/badge/rendering_efficiency-10%2F10-2da44e)](#scorecard-and-verification-toolchain)
[![Browser performance: 10/10](https://img.shields.io/badge/browser_performance-10%2F10-2da44e)](#scorecard-and-verification-toolchain)
[![Code quality and coverage: 10/10](https://img.shields.io/badge/code_quality_%26_coverage-10%2F10-2da44e)](#scorecard-and-verification-toolchain)
[![Mobile Lighthouse (applied): 94/100](https://img.shields.io/badge/Lighthouse_mobile_%28applied%29-94%2F100-2da44e)](#scorecard-and-verification-toolchain)
[![Report LCP (applied): 2.41s](https://img.shields.io/badge/Report_LCP_%28applied%29-2.41s-2da44e)](#scorecard-and-verification-toolchain)

**Stockroom** is a live inventory back-office and market-observatory showcase application built on [`@everything-dies/death-by-a-thousand-cuts`](https://github.com/everything-dies/death-by-a-thousand-cuts) (`@everything-dies/dbatc` / `@everything-dies/dba1000c`). Across 68 component folders in `src/`, product code calls **zero React hooks** while combining REST, GraphQL, WebSocket, and MQTT live feeds, optimistic mutations, XState conflict workflows, role-based access control, multi-skin theming, Sentry error monitoring, cookieless PostHog telemetry, and Deterministic Simulation Testing.

**[Live app](https://fernandocamargo.github.io/framework-demo/)** · **[Storybook workshop](https://fernandocamargo.github.io/framework-demo/storybook/)** · **[Figma Design System](https://www.figma.com/design/bfAYytVXahbZ24LNmKnnwr)** · **[Framework repo](https://github.com/everything-dies/death-by-a-thousand-cuts)** · **[Explainer](https://fernandocamargo.github.io/framework-demo/explainer/)** · **[Manifesto](https://fernandocamargo.github.io/framework-demo/manifesto/)** · **[Scorecard](perf/scorecard.md)**

<p>
  <a href="https://fernandocamargo.github.io/framework-demo/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset=".github/assets/stockroom-report-dark.png" />
      <img alt="Stockroom — Exchange rates report with live BTC/USD trades" src=".github/assets/stockroom-report-light.png" width="100%" />
    </picture>
  </a>
</p>

---

## Features & routes

| Route                                                                                                                                                                                   | What it showcases                                                                                                                                                                                                                                                                                                                                |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **[Report](https://fernandocamargo.github.io/framework-demo/report)** ([`routes/report/`](src/components/app/routes/report))                                                            | Multi-currency FX rates from Frankfurter, historical rate quotes, country metadata via Countries GraphQL, live Kraken WebSocket BTC/USD trade stream (stable `trade_id` keying, zero layout shift), and CSV export.                                                                                                                              |
| **[Catalogue & Products](https://fernandocamargo.github.io/framework-demo/products)** ([`routes/products/`](src/components/app/routes/products))                                        | Live debounced search and category filters, product detail view (`/products/:id`) with image gallery and reviews, create (`/products/new`), delete confirmation modal (`/products/:id/delete`), bulk pricing (`/products/bulk-price`), and inline `+`/`−` stock mutations with optimistic list/detail updates and automatic rollback on failure. |
| **[Conflict-safe Editor](https://fernandocamargo.github.io/framework-demo/products/1/edit)** ([`routes/:id/routes/edit/`](src/components/app/routes/products/routes/%3Aid/routes/edit)) | XState-driven product editor with dirty-draft discard confirmation, concurrent-edit conflict resolution (`keepMine` / `takeTheirs`), Effect Schema validation, and native form bindings.                                                                                                                                                         |
| **[Stock Overview](https://fernandocamargo.github.io/framework-demo/stock)** ([`routes/stock/`](src/components/app/routes/stock))                                                       | Inventory health overview with KPI figures, low-stock and out-of-stock status classification, and direct links into product editing.                                                                                                                                                                                                             |
| **[Orders](https://fernandocamargo.github.io/framework-demo/orders)** ([`routes/orders/`](src/components/app/routes/orders))                                                            | Role-based access control (`acl.ts`), cancellation-safe reads, regional order overview map and summary tiles, order ledger, and line-item detail pages (`/orders/:id`).                                                                                                                                                                          |
| **[Observatory](https://fernandocamargo.github.io/framework-demo/observatory)** ([`routes/observatory/`](src/components/app/routes/observatory))                                        | Live Helsinki HSL tram positions streamed over MQTT on an interactive MapLibre map (with optional Mapbox satellite tiles) alongside real-time EMSC global earthquake events, with drop-and-reconnect recovery.                                                                                                                                   |

---

## Design system, skins, i18n, and shell UX

- **Three skins × Light and Dark modes:** Switch live between `default`, `saas`, and `atelier` skins — each with Light and Dark palettes, OKLCH route-tinted paper stocks, distinct layout densities, and lazy-loaded folder-scoped CSS with zero unused skin styles in the bundle.
- **Internationalization (`en` and `pt-BR`):** Every user-facing string is compiled through FormatJS ICU messages with checked argument signatures and locale switching in the shell settings.
- **Shell workflows & accessibility:** Command Palette (<kbd>⌘</kbd>+<kbd>K</kbd>) with searchable routes and actions, keyboard shortcut directory, guided interactive product Tour, React Aria accessible controls and modal sheets, View Transitions and non-shifting interim placeholders, session/role switcher, runtime feature-flag toggles, and Schema.org `30.1` microdata validated on rendered HTML.
- **Storybook Workshop & Figma Design System:** [Storybook](https://fernandocamargo.github.io/framework-demo/storybook/) auto-generates 160 folder stories (+ 2 check stories) directly from component `mocks.ts` files — organized under **Primitives → Compositions → Pages** (adapted from [Figma Simple Design System (`figma/sds`)](https://github.com/figma/sds)), synchronized with the [Stockroom Figma Design System](https://www.figma.com/design/bfAYytVXahbZ24LNmKnnwr), with live Skin, Locale, and Response toolbar switchers, axe-core accessibility audits, and 3-browser computed-style parity against the production build.

---

## Interactive Lab, observability, and telemetry

Open the **Lab** panel inside the running app ([`components/lab/`](src/components/app/components/lab)) to inspect and stress-test production plumbing directly in the browser:

- **Live failure injection:** Trigger controlled faults in render, read, write, and live stream layers to verify error boundaries, in-place retry, toast notifications, and optimistic cache rollback on demand.
- **Render-cycle inspector:** Highlight live React render activity across the page while keeping `0` wasted commits, discards, or unmounts across the 54-run `perf:gate`.
- **Error monitoring (Sentry):** Unhandled errors and boundary catches report to Sentry via [`src/services/monitoring/`](src/services/monitoring), with hidden source maps uploaded automatically during GitHub Pages builds.
- **Product telemetry (PostHog EU):** Cookieless, memory-persisted analytics (zero autocapture) wired through [`src/services/telemetry/`](src/services/telemetry). Component `telemetry.ts` descriptors compose human-readable UI trails and session narratives along the component tree — including across portaled modals and dialogs.

---

## Built on `@everything-dies/death-by-a-thousand-cuts`

Stockroom consumes [`@everything-dies/death-by-a-thousand-cuts`](https://github.com/everything-dies/death-by-a-thousand-cuts) as a regular npm dependency (also published as `@everything-dies/dbatc` and `@everything-dies/dba1000c`; the name draws on [Creeping normality](https://en.wikipedia.org/wiki/Creeping_normality) and Naked City’s [_Leng Tch'e_](<https://en.wikipedia.org/wiki/Leng_Tch%27e_(album)>)). No framework code is vendored in this repository.

| Directory                             | Role in Stockroom                                                                                                                                                                                                        |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [`src/components/`](src/components)   | 68 component and route folders (`types.ts`, `props.ts`, `async.ts`, `handlers.ts`, `state.ts`, `forms/`, `acl.ts`, `shortcuts.ts`, `telemetry.ts`, `i18n.ts`, `style/skins/`, `render.tsx`, `mocks.ts`) with **0 hooks** |
| [`src/services/`](src/services)       | Domain services, Effect schemas, and declarative `writes.ts` cache invalidation/optimistic update maps                                                                                                                   |
| [`src/clients/`](src/clients)         | Transport clients (`ky` / `fetch`, axios, Apollo GraphQL, tRPC, WebSocket, Socket.IO, MQTT, Firebase)                                                                                                                    |
| [`e2e/`](e2e) & [`e2e/dst/`](e2e/dst) | Playwright E2E journeys and Deterministic Simulation Testing contract matrices + seeded explorer                                                                                                                         |
| [`.storybook/`](.storybook)           | Stockroom workshop configuration, preview chrome, and computed-style parity specs                                                                                                                                        |

For the compiler architecture, folder contract, exports, CLI commands, and seven compiled walkthroughs, see the **[Death by a Thousand Cuts repository](https://github.com/everything-dies/death-by-a-thousand-cuts)**, **[Framework specification](https://github.com/everything-dies/death-by-a-thousand-cuts/blob/main/framework/readme.md)**, and **[Your first feature](https://github.com/everything-dies/death-by-a-thousand-cuts/blob/main/framework/guide.md)**.

> [!TIP]
> In VS Code, accept **Use Workspace Version** for TypeScript ([`.vscode/`](.vscode)) so injected parameter types, completions, and convention errors from `@everything-dies/death-by-a-thousand-cuts/typescript` load live in the editor.

---

## Testing: E2E-first, Deterministic Simulation Testing (DST), and local signoff

Product UI behavior is verified in **real browsers**, not jsdom provider soups:

- **Zero `@testing-library/react` in `src/`** (enforced by ESLint `no-restricted-imports` in [`eslint.config.mjs`](eslint.config.mjs)). Consumer unit tests under `src/` stay pure, zero-DOM, and sub-millisecond: XState statecharts (`state.test.ts`), Effect schemas, math/URL/ACL helpers, and service/client protocol logic. This keeps browser E2E laser-focused on real UI, cookie, routing, focus, and network behavior.
- **Deterministic Simulation Testing ([`e2e/dst/`](e2e/dst)):** Inspired by TigerBeetle’s DST / VOPR discipline, every DST spec drives the **unmodified production `dist/` bundle** through a worker-scoped in-process loopback HTTP server ([`simulator.ts`](e2e/dst/simulator.ts)) — zero Playwright `page.route()` IPC tax on `/api/*`, real `HttpOnly` `Set-Cookie` jars across Chromium/Firefox/WebKit, real `ky` retries, and zero live external network calls:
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

## Scorecard and verification toolchain

> [!IMPORTANT]
> **Binary scoring, zero drift.** The three `0–10` rubrics use strict `0`/`1` pass-fail thresholds (no partial credit, no skipped tests, no retries). `Lighthouse` stays on its own `0–100` scale using **applied DevTools throttling** over **HTTP/2 + gzip** (median of 3 runs, healthy fixture WebSocket). ESLint rejects inline disables (`noInlineConfig: true`), and [`tools/oxlint/strictness.test.mjs`](tools/oxlint/strictness.test.mjs) fails CI if any disabled rule or `tsconfig` check weakens.

| Score                                |                    Target | Progression (`b1109af0` → `cf8ed595`)[^1] | Status |
| ------------------------------------ | ------------------------: | ----------------------------------------: | :----: |
| Rendering efficiency                 |                     10/10 |                          8/10 → **10/10** |   ✓    |
| Browser performance                  |                     10/10 |                          7/10 → **10/10** |   ✓    |
| Code quality and regression coverage |                     10/10 |                          7/10 → **10/10** |   ✓    |
| Report applied mobile Lighthouse     | ≥ 90/100 (LCP ≤ 2,500 ms) | 89/100 (3,008 ms) → **94/100 (2,405 ms)** |   ✓    |

> [!NOTE]
> **Verified on 13 December 2026 (`cf8ed595`).** Every audit item raised on 11 December 2026 (`263df960`) is resolved and re-verified on `main` (CI run [`49151515084`](https://github.com/fernandocamargo/framework-demo/actions/runs/49151515084), 26/26 jobs green on attempt 1): live trades key rows by `trade_id` (`0.0349` median mobile CLS across 4 throttled batches), `npm run doctor` reports `0 findings, 4 ignored (reviewed)` with zero renames, and applied mobile Lighthouse on the public page passes on both `/` (`95/100`, `2,444 ms` median LCP) and `/report` (`94/100`, `2,405 ms` median LCP; `95/100`, `2,352 ms` local HTTP/2+gzip), with every run below `2,500 ms`.

Full 20-point binary ledger and local reproduction commands: **[`perf/scorecard.md`](perf/scorecard.md)**.

### Measurement and verification toolchain

| Area                                   | Tools and Web Platform APIs                                                                                                                                                                                                                                                                                                                                                                                                                                 | Enforced signal                                                                                                                                           |
| -------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Web Vitals & loading                   | [`web-vitals`](https://github.com/GoogleChrome/web-vitals) 6 (`onLCP`, `onINP`, `onCLS`) · [Lighthouse](https://developer.chrome.com/docs/lighthouse) 13 (`h2-gzip`, applied DevTools throttling)                                                                                                                                                                                                                                                           | Dev vitals in `src/main.tsx`; 3-run applied mobile audit on live `/report` (`2,405 ms` LCP, `0 ms` TBT, `0.0042` CLS) and `/` (`2,444 ms` LCP, `95/100`). |
| Web Platform perf APIs & traces        | [Long Animation Frames (LoAF)](https://developer.mozilla.org/en-US/docs/Web/API/PerformanceLongAnimationFrameTiming) · [Event Timing](https://developer.mozilla.org/en-US/docs/Web/API/PerformanceEventTiming) · [Layout Instability](https://developer.mozilla.org/en-US/docs/Web/API/LayoutShift) · [LCP](https://developer.mozilla.org/en-US/docs/Web/API/LargestContentfulPaint) · CDP                                                                  | [`perf/frames.mjs`](perf/frames.mjs) long frames (> 50 ms) & forced-layout stacks; CDP 80-keystroke trace (`0` React commits).                            |
| React diagnostics & render profiling   | [React Doctor](https://github.com/millionco/react-doctor) (`0.9.23`, telemetry off) · React `<Profiler>` & fiber recorder ([`perf/gate.mjs`](perf/gate.mjs), [`perf/cycles.mjs`](perf/cycles.mjs))                                                                                                                                                                                                                                                          | Static `--blocking warning` scan (`0 findings, 4 ignored (reviewed)`) + CDP runtime scan; 54-run 3-engine gate (`0` wasted commits, discards, unmounts).  |
| Linters, Rust type-aware & format      | [Oxlint](https://oxc.rs/docs/guide/usage/linter) 1.96 (`@cloudflare/oxlint-config`, [`tsrs`](https://github.com/oxc-project/tsrs), [`@everything-dies/death-by-a-thousand-cuts/oxlint`](https://github.com/everything-dies/death-by-a-thousand-cuts)) · [ESLint](https://eslint.org/) 10 (`typescript-eslint`, React Compiler `eslint-plugin-react-hooks`, `perfectionist`, 9 `framework/*` AST rules) · [oxfmt](https://oxc.rs/docs/guide/usage/formatter) | Zero warnings across 312 Oxlint rules + ESLint (`noInlineConfig: true`), locked by [`strictness.test.mjs`](tools/oxlint/strictness.test.mjs).             |
| Compiler, CSS, dead code & lockfile    | [TypeScript](https://www.typescriptlang.org/) 5.9 + TS plugin · `dbatc check-transforms` · [Lightning CSS](https://lightningcss.dev/) & [PostCSS](https://postcss.org/) · `dbatc dead` (Knip + mount-graph) · [`lockfile-lint`](https://github.com/lirantal/lockfile-lint)                                                                                                                                                                                  | 731 compiled modules checked, folder CSS scoping (`check:styles`), XState entry purity, state-test parity, 0 dead skins, HTTPS npm.                       |
| Browser, a11y, microdata & unit suites | [Playwright](https://playwright.dev/) 1.65 (`mcr.microsoft.com/playwright:v1.65.2-noble`) · [Storybook](https://storybook.js.org/) 11 (`addon-vitest`, `@vitest/browser-playwright`, `addon-a11y`/axe-core) · Schema.org `30.1` microdata validator · [Vitest](https://vitest.dev/) 5 · [MSW](https://mswjs.io/) 3 · Node `node:test`                                                                                                                       | 163 E2E specs × 3 engines (`489` per push, `2,445` nightly), 162 stories × 3 engines (`486`), style `parity`, DST matrices, Stockroom unit & tooling.     |

**Automation:** [`.github/workflows/ci.yml`](.github/workflows/ci.yml) runs a lean Chromium gate on `pull_request` (no duplicate `push` runs on PR branches) and the full 3-engine matrix (`chromium`, `webkit`, `firefox`) + `e2e/dst/` + 54-run `renders` gate + Pages build, Sentry source-map upload, and deploy once on `main` behind one required `ci-gate`; [`.github/workflows/flake-hunt.yml`](.github/workflows/flake-hunt.yml) runs E2E `--repeat-each=5` nightly across all 3 engines with zero retries.

---

## Stack & local run

| Layer          | Libraries                                                                                                                                                                                                                                                                              |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Framework      | [`@everything-dies/death-by-a-thousand-cuts`](https://www.npmjs.com/package/@everything-dies/death-by-a-thousand-cuts) (`0.1.2`)                                                                                                                                                       |
| Rendering      | [React](https://react.dev/) 19.3 + [React Compiler](https://react.dev/learn/react-compiler) · [React Router](https://reactrouter.com/) 8 · [React Aria Components](https://react-spectrum.adobe.com/react-aria/) · [MapLibre GL](https://maplibre.org/)                                |
| Data & state   | [TanStack Query](https://tanstack.com/query/latest) 5 · [XState](https://stately.ai/docs/xstate) 5 · [Redux Toolkit](https://redux-toolkit.js.org/) 2 · [React Hook Form](https://react-hook-form.com/) 7 · [Effect](https://effect.website/) Schema                                   |
| Cross-cutting  | [FormatJS](https://formatjs.github.io/) · [OpenFeature](https://openfeature.dev/) · [react-error-boundary](https://github.com/bvaughn/react-error-boundary) · [TanStack Hotkeys](https://tanstack.com/hotkeys/latest) · [Sentry](https://sentry.io/) · [PostHog](https://posthog.com/) |
| Clients        | `ky` / `fetch`, `WebSocket`, [axios](https://axios-http.com/), [Apollo Client](https://www.apollographql.com/docs/react/), [tRPC](https://trpc.io/), [Socket.IO](https://socket.io/), [MQTT.js](https://github.com/mqttjs/MQTT.js), [Firebase](https://firebase.google.com/docs)       |
| Build & checks | [Vite](https://vite.dev/) 8 · [TypeScript](https://www.typescriptlang.org/) 5.9 · [Verification toolchain](#measurement-and-verification-toolchain)                                                                                                                                    |

> [!WARNING]
> Use **Node 24** on **macOS, Linux, or WSL**. Route folders such as `routes/:id` contain a colon, which native Git for Windows cannot check out.

```sh
npm ci
npm run dev        # http://localhost:5180 (live public APIs: DummyJSON, Frankfurter, Kraken, HSL MQTT, EMSC)
npm run storybook  # http://localhost:6006 (162 auto-generated component stories)
npm run signoff    # Local pre-merge signoff: static gates, unit tests, single build, DST matrices + explorer, E2E
npm run dst        # Deterministic Simulation Testing (e2e/dst/) against existing dist/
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
| `npm run framework:explain`              | Framework CLI explainer (`dbatc`).                                                                                                                                                 |
| `npm run dead`                           | Knip + framework mount-graph dead-code scan (`dbatc dead`).                                                                                                                        |

**Optional satellite imagery on `/observatory`:** create a public Mapbox token (`styles:tiles`, restricted to `http://localhost:5180`), set `VITE_MAPBOX_TOKEN` in `.env.local`, and restart Vite ([token restrictions](https://docs.mapbox.com/accounts/guides/tokens/#url-restrictions)).

**Repository conventions:** lowercase file/folder names (`npm run lint:paths`, except `AGENTS.md`, `CLAUDE.md`, `SKILL.md`); relative imports stay in-folder or below (`@/` across folders); module-scope declarations exported.

The [Stockroom Figma Design System](https://www.figma.com/design/bfAYytVXahbZ24LNmKnnwr) mirrors Storybook’s **Primitives → Compositions → Pages** taxonomy, adapted from [Figma Simple Design System (`figma/sds`)](https://github.com/figma/sds). The file also mirrors Stockroom’s semantic Light/Dark variables, OKLCH route paper stocks, typography and lift styles, and desktop screens.

**Data credits:** [NASA Blue Marble](https://commons.wikimedia.org/wiki/File:Land_ocean_ice_2048.jpg) (CC BY-SA 3.0) · [EMSC SeismicPortal](https://www.seismicportal.eu/realtime.html) (CC BY 4.0) · [City of Helsinki](https://www.hel.fi/en/decision-making/information-on-helsinki/maps-and-geospatial-data/make-better-use-of-geospatial-data/open-geographic-data) (CC BY 4.0) · [HSL vehicle positions](https://digitransit.fi/en/developers/apis/5-realtime-api/vehicle-positions/high-frequency-positioning/) · [Countries GraphQL](https://github.com/trevorblades/countries).

</details>

---

## Contact and license

Feedback, critiques, and real-app trials are welcome: [camargodelbuono@gmail.com](mailto:camargodelbuono@gmail.com) · [LinkedIn](https://www.linkedin.com/in/fernandocamargodelbuono) · [GitHub](https://github.com/fernandocamargo).

[Apache License 2.0](license) — Copyright 2026 Fernando Camargo Del Buono.

[^1]: Row 1 badges (`CI`, `Flake hunt`, `License`) update live from GitHub. Row 2 scorecard and Lighthouse badges reflect the full verification of `main` at [`cf8ed595`](https://github.com/fernandocamargo/framework-demo/commit/cf8ed595e965d6ff2e8b863e0f04ff25e7b5d947) (13 December 2026), where **Rendering efficiency** normalizes points 1–5 of **Browser performance** to 10.
