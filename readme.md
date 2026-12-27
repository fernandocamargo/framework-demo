# Stockroom

[![CI](https://github.com/fernandocamargo/framework-demo/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/fernandocamargo/framework-demo/actions/workflows/ci.yml)
[![Flake hunt](https://github.com/fernandocamargo/framework-demo/actions/workflows/flake-hunt.yml/badge.svg)](https://github.com/fernandocamargo/framework-demo/actions/workflows/flake-hunt.yml)
[![Browsers: Chromium · Firefox · WebKit](https://img.shields.io/badge/browsers-Chromium%20%C2%B7%20Firefox%20%C2%B7%20WebKit-0969da)](perf/scorecard.md)
[![Hooks in src/: 0](https://img.shields.io/badge/hooks_in_src%2F-0-2da44e)](#built-on-death-by-a-thousand-cuts)
[![License](https://img.shields.io/github/license/fernandocamargo/framework-demo?color=0969da)](license)

[![Rendering efficiency: 10/10](https://img.shields.io/badge/rendering_efficiency-10%2F10-2da44e)](perf/scorecard.md)
[![Browser performance: 10/10](https://img.shields.io/badge/browser_performance-10%2F10-2da44e)](perf/scorecard.md)
[![Code quality and coverage: 10/10](https://img.shields.io/badge/code_quality_%26_coverage-10%2F10-2da44e)](perf/scorecard.md)
[![Mobile Lighthouse (applied): 94/100](https://img.shields.io/badge/Lighthouse_mobile_%28applied%29-94%2F100-2da44e)](perf/scorecard.md)
[![Report LCP (applied): 2.41s](https://img.shields.io/badge/Report_LCP_%28applied%29-2.41s-2da44e)](perf/scorecard.md)

**Stockroom** is a live inventory back-office and market-observatory showcase application built on [`@everything-dies/death-by-a-thousand-cuts`](https://github.com/everything-dies/death-by-a-thousand-cuts) (`@everything-dies/dbatc` / `@everything-dies/dba1000c`). Across 68 component folders in `src/`, product code calls **zero React hooks** while combining REST, GraphQL, WebSocket, and MQTT live feeds, optimistic mutations, XState conflict workflows, role-based access control, multi-skin theming, Sentry error monitoring, cookieless PostHog telemetry, and Deterministic Simulation Testing.

**[Live app](https://fernandocamargo.github.io/framework-demo/)** · **[Storybook workshop](https://fernandocamargo.github.io/framework-demo/storybook/)** · **[Figma Design System](https://www.figma.com/design/bfAYytVXahbZ24LNmKnnwr)** · **[Design tokens (W3C DTCG)](https://fernandocamargo.github.io/framework-demo/tokens/index.json)** · **[Framework repo](https://github.com/everything-dies/death-by-a-thousand-cuts)**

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

- **Four skins × Light and Dark modes:** Switch live between `default`, `saas`, `atelier`, and render-swappable `monolith` skins (layout overrides across Report, Stock, Products, and Orders) — each with Light and Dark palettes, OKLCH route-tinted paper stocks, distinct layout densities, lazy-loaded folder-scoped CSS with zero unused skin styles in the bundle, and W3C DTCG token exports (`npm run tokens`, see [Design tokens & Figma bridge](docs/design-tokens.md)).
- **Internationalization (`en` and `pt-BR`):** Every user-facing string is compiled through FormatJS ICU messages with checked argument signatures and live locale switching in shell settings.
- **Shell workflows & accessibility:** Command Palette (<kbd>⌘</kbd>+<kbd>K</kbd>) with searchable routes and actions, keyboard shortcut directory, guided interactive product Tour, React Aria accessible controls and modal sheets, View Transitions and non-shifting interim placeholders, session/role switcher, runtime feature-flag toggles, and Schema.org `30.1` microdata validated on rendered HTML.
- **Storybook Workshop & Figma Design System:** [Storybook](https://fernandocamargo.github.io/framework-demo/storybook/) auto-generates 160 folder stories (+ 2 check stories) from component `mocks.ts` files — organized under **Primitives → Compositions → Pages** (adapted from [Figma Simple Design System (`figma/sds`)](https://github.com/figma/sds)), synchronized with the [Stockroom Figma Design System](https://www.figma.com/design/bfAYytVXahbZ24LNmKnnwr), with live Skin, Locale, and Response toolbar switchers, axe-core accessibility audits, and 3-browser computed-style parity against production.

### Figma, `figma/sds`, and Figma Code Connect

Stockroom connects design and engineering through a structured workflow linking the [Stockroom Figma Design System](https://www.figma.com/design/bfAYytVXahbZ24LNmKnnwr) to production code:

- **Taxonomy adapted from [`figma/sds`](https://github.com/figma/sds):** Storybook and semantic token organization adopt the **Primitives → Compositions → Pages** hierarchy from Figma's Simple Design System community library.
- **W3C DTCG token exports:** All four skins (`default`, `saas`, `atelier`, `monolith`) across Light and Dark modes export to DTCG 2025.10 JSON via `npm run tokens` (published live at [tokens/index.json](https://fernandocamargo.github.io/framework-demo/tokens/index.json)), ready for Tokens Studio or Figma's Variables REST API (see [`docs/design-tokens.md`](docs/design-tokens.md)).
- **Figma Code Connect & zero-refactor skinning:** Published Figma components map via [Figma Code Connect](https://developers.figma.com/docs/code-connect/) (`.figma.ts` templates) directly to Stockroom folder components, displaying real production imports and props in Dev Mode. Meanwhile, `style/skins/` and `render/skins/` let designers iterate on density, visual style, and layout structures (`monolith`) without refactoring business logic, statecharts, or access control.

---

## Interactive Lab, observability, and telemetry

Open the **Network lab** panel inside the running app ([`components/lab/`](src/components/app/components/lab)) to inspect and stress-test production plumbing directly in the browser:

- **Live failure injection:** Inject latency, failure rates, forced `500`/`429` responses, offline mode, token expiry/revocation, and mid-edit conflicts to verify error boundaries, in-place retry, toast notifications, and optimistic cache rollback on demand.
- **Render-cycle inspector:** Highlight live React render activity across the page while keeping `0` wasted commits, discards, or unmounts across the 54-run `perf:gate`.
- **Error monitoring (Sentry):** Unhandled errors and boundary catches flow through [`src/components/root/failure.ts`](src/components/root/failure.ts) → [`src/services/monitoring/`](src/services/monitoring), loading only the tree-shaken Sentry core lazily on the first failure (`~29 KB` gzip) with hidden source maps uploaded in CI and build-time unresolved issue snapshots in Network lab.
- **Product telemetry (PostHog EU):** Cookieless, memory-persisted analytics via `posthog-js/dist/module.slim.no-external` (`~56 KB` gzip, zero autocapture, zero external script loading or session recording) wired through [`src/services/telemetry/`](src/services/telemetry). Component `telemetry.ts` descriptors compose human-readable UI trails and session narratives along the component tree — including across portaled modals and dialogs.

---

## Built on `@everything-dies/death-by-a-thousand-cuts`

Stockroom consumes [`@everything-dies/death-by-a-thousand-cuts`](https://github.com/everything-dies/death-by-a-thousand-cuts) (`0.8.0`) and [`@everything-dies/paso-inferior`](https://github.com/everything-dies/paso-inferior) (`0.4.0`) from npm with zero framework code vendored locally. All architecture, testing methodology, verification toolchain, and stack documentation live in the framework repository so consumer apps stay lean and up to date:

- **[this-is-a-test showcase](https://github.com/everything-dies/this-is-a-test)** — `TIAT_BRIDGE=1` emits `recorder-manifest.json`; default production builds add 0 B. The [adapter](e2e/tiat.adapter.mjs) generates an ARIA-first [catalogue spec](e2e/tiat-catalogue.spec.ts), with drift verified in [tools/tiat.test.ts](tools/tiat.test.ts).
- **[How the build wires a folder & folder contract](https://github.com/everything-dies/death-by-a-thousand-cuts#how-the-build-wires-a-folder)** — compiler wiring, layer filenames, exports, and `dbatc` CLI
- **[Testing philosophy: E2E-first, DST, and local signoff](https://github.com/everything-dies/death-by-a-thousand-cuts#testing-philosophy-e2e-first-deterministic-simulation-testing-dst-and-local-signoff)** — implemented here in [`e2e/dst/`](e2e/dst) and [`tools/signoff.ts`](tools/signoff.ts)
- **Paired DST intervention oracles** — [`paired-interventions.spec.ts`](e2e/dst/paired-interventions.spec.ts) repeats fixed-seed product journeys against reset simulator state, changing only a write fault and checking persisted state, request outcomes, and quiescent invariants.
- **Statechart model-based testing** — `modelPaths` / `runModelPaths` from `@everything-dies/death-by-a-thousand-cuts/testing` enumerate every reachable state and transition of a component's `state.ts` machine, complementing DST and E2E verification with specification-grounded testing (_Spec2Repo_, [arXiv:2612.13254](https://arxiv.org/abs/2612.13254)); see [`state.paths.test.ts`](src/components/app/components/lab/components/panel/components/renders/state.paths.test.ts)
- **[Verification toolchain & binary scoring](https://github.com/everything-dies/death-by-a-thousand-cuts#verification-toolchain-and-binary-scoring)** — Stockroom's verified 20-point ledger lives in [`perf/scorecard.md`](perf/scorecard.md) (`10/10` rendering, `10/10` browser performance, `10/10` code quality, `94/100` applied mobile Lighthouse / `2,405 ms` LCP[^1])
- **[Core stack & principles](https://github.com/everything-dies/death-by-a-thousand-cuts#core-stack)** — React 19 + Compiler, Router, Query, XState, RHF v8 + `paso-inferior`, Redux, Effect, FormatJS, OpenFeature, Vite 8

| Directory                             | Role in Stockroom                                                                                                    |
| ------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| [`src/components/`](src/components)   | 68 component and route folders with **0 hooks**                                                                      |
| [`src/services/`](src/services)       | Domain services, Effect schemas, and declarative `writes.ts` optimistic update / revalidation maps                   |
| [`src/clients/`](src/clients)         | Transport & observability clients (`ky`, axios, Apollo, tRPC, WebSocket, Socket.IO, MQTT, Firebase, Sentry, PostHog) |
| [`e2e/`](e2e) & [`e2e/dst/`](e2e/dst) | Playwright E2E journeys and Deterministic Simulation Testing contract matrices + seeded explorer                     |
| [`.storybook/`](.storybook)           | Stockroom workshop configuration, preview chrome, and computed-style parity specs                                    |

> [!TIP]
> In VS Code, accept **Use Workspace Version** for TypeScript ([`.vscode/`](.vscode)) so injected parameter types, completions, and convention errors load live in the editor.

---

## Local run

> [!WARNING]
> Use **Node 24** on **macOS, Linux, or WSL**. Route folders such as `routes/:id` contain a colon, which native Git for Windows cannot check out.

```sh
npm ci
npm run dev        # http://localhost:5180 (live public APIs: DummyJSON, Frankfurter, Kraken, HSL MQTT, EMSC)
npm run storybook  # http://localhost:6006 (162 auto-generated component stories)
npm run signoff    # Local pre-merge signoff: static gates, unit tests, single build, DST matrices + explorer, E2E
npm run dst        # Deterministic Simulation Testing (e2e/dst/) against existing dist/
npm run perf:gate  # 54-run render gate across Chromium, WebKit, and Firefox
```

<details>
<summary>All scripts, Mapbox setup, data credits, and repository conventions</summary>

| Script                                   | What it does                                                                                                                                                      |
| ---------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run dev`                            | Dev server on port 5180.                                                                                                                                          |
| `npm run build`, `npm run preview`       | Production build and preview server on port 5181.                                                                                                                 |
| `npm run check`, `npm run check:static`  | All static gates (`dbatc` compiler/style/state/route-E2E/initial-entry checks, lockfile, references, lint, oxfmt, typecheck), tests, and build.                   |
| `npm run typecheck`                      | Generates folder declarations & stories, runs TypeScript with the framework plugin and convention checks.                                                         |
| `npm run test`                           | `node --test` for consumer tooling (`test:tools`) and Vitest for the app (`test:unit`).                                                                           |
| `npm run lint`, `npm run lint:slop`      | ESLint (`--max-warnings=0`) + path check; Oxlint (`--deny-warnings`).                                                                                             |
| `npm run format`, `npm run format:check` | ESLint/Oxlint autofix + oxfmt format or check.                                                                                                                    |
| `npm run e2e`                            | Builds, serves, and runs Playwright E2E (Chromium locally; set `WEBKIT`/`FIREFOX` for extra engines).                                                             |
| `npm run dst`                            | Runs Deterministic Simulation Testing (`e2e/dst/`) via loopback server against pre-built `dist/` (`SEED=<n>` replays a seed deterministically).                   |
| `npm run signoff`                        | Local pre-merge signoff: `check:static`, `test:unit`, single fixture `dist/` build, `dst`, and Chromium `e2e` (`SIGNOFF_FULL=1` adds `test:tools` + `perf:gate`). |
| `npm run perf:gate`                      | 54-run render gate in Chromium, WebKit, and Firefox.                                                                                                              |
| `npm run perf`, `npm run perf:frames`    | Render counts and LoAF / Event Timing / forced-layout profiling ([`perf/readme.md`](perf/readme.md)).                                                             |
| `npm run doctor`                         | Static React Doctor scan (`0.9.23`, telemetry off, blocking on warnings); pass `runtime` for CDP trace scan.                                                      |
| `npm run storybook`                      | Storybook workshop on port 6006.                                                                                                                                  |
| `npm run test-storybook`                 | Renders all 162 stories across Chromium, WebKit, and Firefox.                                                                                                     |
| `npm run parity`                         | Computed-style parity between production build and static Storybook across all 3 engines.                                                                         |
| `npm run framework:explain`              | Framework CLI explainer (`dbatc`).                                                                                                                                |
| `npm run dead`                           | Knip + framework mount-graph dead-code scan (`dbatc dead`).                                                                                                       |

**Optional satellite imagery on `/observatory`:** create a public Mapbox token (`styles:tiles`, restricted to `http://localhost:5180`), set `VITE_MAPBOX_TOKEN` in `.env.local`, and restart Vite ([token restrictions](https://docs.mapbox.com/accounts/guides/tokens/#url-restrictions)).

**Repository conventions:** lowercase file/folder names (`npm run lint:paths`, except `AGENTS.md`, `CLAUDE.md`, `SKILL.md`); relative imports stay in-folder or below (`@/` across folders); module-scope declarations exported.

**Data credits:** [NASA Blue Marble](https://commons.wikimedia.org/wiki/File:Land_ocean_ice_2048.jpg) (CC BY-SA 3.0) · [EMSC SeismicPortal](https://www.seismicportal.eu/realtime.html) (CC BY 4.0) · [City of Helsinki](https://www.hel.fi/en/decision-making/information-on-helsinki/maps-and-geospatial-data/make-better-use-of-geospatial-data/open-geographic-data) (CC BY 4.0) · [HSL vehicle positions](https://digitransit.fi/en/developers/apis/5-realtime-api/vehicle-positions/high-frequency-positioning/) · [Countries GraphQL](https://github.com/trevorblades/countries).

</details>

---

## Contact and license

Feedback, critiques, and real-app trials are welcome: [camargodelbuono@gmail.com](mailto:camargodelbuono@gmail.com) · [LinkedIn](https://www.linkedin.com/in/fernandocamargodelbuono) · [GitHub](https://github.com/fernandocamargo).

[Apache License 2.0](license) — Copyright 2026 Fernando Camargo Del Buono.

[^1]: Row 1 badges (`CI`, `Flake hunt`, `License`) update live from GitHub. Row 2 scorecard and Lighthouse badges reflect the verified run of `main` at [`cf8ed595`](https://github.com/fernandocamargo/framework-demo/commit/cf8ed595e965d6ff2e8b863e0f04ff25e7b5d947) (13 December 2026), documented in [`perf/scorecard.md`](perf/scorecard.md).
