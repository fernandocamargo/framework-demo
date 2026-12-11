# Stockroom quality and performance scorecard

> [!IMPORTANT]
> Every point below is strictly binary (`0` or `1`) against a fixed threshold — no partial credit, no skipped tests, no retries, and no weakened lint or TypeScript rules.

This ledger defines how Stockroom's score ranges work, how each point is asserted deterministically, and the latest audited results on `main` ([`1220054c`](https://github.com/fernandocamargo/framework-demo/commit/1220054cbfa7314d36886f8fbaae99e378b98517)).

## How the score ranges are defined

Stockroom tracks three **0–10** lab scorecards and keeps **Lighthouse** separate on its own **0–100** scale:

- **Binary points only (`0` or `1`).** Every criterion has a single required outcome against a fixed threshold. There is no partial credit, no weighted curve, no skipped test, no weakened lint rule and no test retry.
- **Browser performance (`0–10`).** Ten independent runtime checks: points 1–5 assert React render and component-identity discipline; points 6–10 assert real-browser request cancellation, live-stream DOM stability, layout stability (CLS) and mobile loading under applied throttling (LCP and TBT).
- **Rendering efficiency (`0–10`).** Points 1–5 of the browser suite normalized to 10 (each check worth 2 points), isolating the framework's zero-wasted-render invariant while keeping raw zero counters as the source of truth.
- **Code quality and regression coverage (`0–10`).** Ten checks spanning static analysis, type and compiled-transform verification, repository invariants, production build, Node and Vitest test suites, three-engine E2E, three-engine Storybook, static React Doctor diagnostics, skin deduplication and framework-aware dead-code accuracy.
- **Mobile Lighthouse (`0–100`).** Measured on `/report` over local **HTTP/2 with gzip** and **applied Chrome DevTools throttling** (median of three runs with a healthy fixture WebSocket), rather than simulated throttling.

> [!NOTE]
> **Corrected on 11 December 2026.** An independent rerun and review of the commits from `b1109af0` to `263df960` changed the last column. Browser point 8 does not count: the live trade rows are keyed by position, so the layout-shift measure sees no row move, but a person still sees the rows move. Quality point 8 does not count: some React Doctor findings were cleared by renames and moved code, not by a fix. Quality point 5 failed once in the rerun, by a flaky unit test (`session.test.tsx`). Lighthouse is the median of three runs on the public page: 94, LCP 2,487 ms (one run of three was over 2,500 ms). The column header keeps its old commit; the scores are those of `263df960`.

## Summary progression

| Score                                |                    Target | Dec 10 baseline (`b1109af0`) | Scores push (`0c855864`) | Audited `main` (`1220054c`) |
| ------------------------------------ | ------------------------: | ---------------------------: | -----------------------: | --------------------------: |
| Rendering efficiency                 |                     10/10 |                         8/10 |                    10/10 |                   **10/10** |
| Browser performance                  |                     10/10 |                         7/10 |                    10/10 |                    **9/10** |
| Code quality and regression coverage |                     10/10 |                         7/10 |                    10/10 |                    **8/10** |
| Report applied mobile Lighthouse     | ≥ 90/100 (LCP ≤ 2,500 ms) |        89/100 (3,008 ms LCP) |    95/100 (2,440 ms LCP) |   **94/100 (2,487 ms LCP)** |

## Rendering and browser performance (10 points)

Points 1–5 determine **Rendering efficiency** (normalized to 10); all 10 points determine **Browser performance**.

| Point | Required assertion                                                                | Deterministic method                                                                                                     | Audited (`1220054c`)                                                         |
| ----- | --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------- |
| 1     | Zero unchanged consumer commits across the rendering gate                         | `npm run perf:gate` (React profiling build + `<Profiler>` fiber recorder across 54 runs in Chromium, WebKit and Firefox) | **Pass** (`0`, 54/54)                                                        |
| 2     | Zero recorded discarded consumer calls across the rendering gate                  | Same 54-run three-engine gate (`perf/gate.mjs`, including cold `pt-BR/dark` visits)                                      | **Pass** (`0`, 54/54)                                                        |
| 3     | Zero unintended post-startup component unmounts                                   | Same 54-run three-engine gate (`perf/gate.mjs`)                                                                          | **Pass** (`0`, 54/54)                                                        |
| 4     | Zero unchanged wrapper commits in same-page Report navigation                     | Report query and history transitions in `perf/gate.mjs` (`perf/steps.mjs`)                                               | **Pass** (`0`, 54/54)                                                        |
| 5     | Zero React commits in the traced valid 80-keystroke editor burst                  | Chrome DevTools Protocol (CDP) traced typing burst over the profiling build (`node` and `focus` identity verified)       | **Pass** (`0` commits, `node: true`, `focus: true`)                          |
| 6     | Departing a pending native search aborts the in-flight request                    | Fixtured `AbortController` transport-close + `AbortError` check (`RUNS=4` across Chromium, Firefox and WebKit)           | **Pass** (`12/12`, 4/4 each)                                                 |
| 7     | Four-batch Kraken live-trades replay preserves the unrelated rates table DOM node | Live WebSocket replay across Chromium, Firefox and WebKit (`3` runs per engine)                                          | **Pass** (`9/9` retained)                                                    |
| 8     | Median mobile Report CLS ≤ 0.10 during the Kraken live-trades replay              | Browser Layout Instability API (`layout-shift`) during the four-batch mobile replay                                      | **Does not count** (`0.0000` CLS, with rows keyed by position: see the note) |
| 9     | Median mobile Report LCP ≤ 2,500 ms under applied Lighthouse throttling           | Lighthouse 13, local HTTP/2 + gzip, applied DevTools throttling, 3 runs with healthy fixture WebSocket                   | **Pass** (`2,425 ms` median; `2,414 / 2,425 / 2,434 ms`; 95)                 |
| 10    | Median mobile Report TBT ≤ 200 ms under applied Lighthouse throttling             | Same 3-run applied mobile Lighthouse suite                                                                               | **Pass** (`0 ms` median; `0.0003` CLS; `95 / 95 / 95` scores)                |

## Code quality and regression coverage (10 points)

| Point | Required assertion                                              | Deterministic method                                                                                                                        | Audited (`1220054c`)                                      |
| ----- | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| 1     | ESLint, Oxlint and formatter checks green                       | `npm run lint`, `npm run lint:slop` (`--deny-warnings`), `npm run format:check` (`oxfmt`)                                                   | **Pass** (`0` warnings, `0` errors across 1,109 files)    |
| 2     | Type checking and compiled-transform checks green               | `npm run typecheck` (`tsc` + framework TS plugin) and `npm run check:transforms`                                                            | **Pass** (705 files/modules, `0` findings)                |
| 3     | Layer, invariant, lockfile checks and production build green    | `check:lockfile`, `check:initial-entry`, `check:styles`, `check:state-tests`, `check:references`, `check:playwright-image`, `npm run build` | **Pass** (`189.1 KB` gz on `/report`, 5 preloaded chunks) |
| 4     | Node framework and tooling tests green                          | `npm run test:framework` (`node --test`, 4 shards in CI)                                                                                    | **Pass** (`774/774`)                                      |
| 5     | Vitest unit project green on the full run                       | `npm run test:unit` (app, runtime, microdata, perf recorder)                                                                                | **Fail** (`567/568` in the rerun: one flaky test)         |
| 6     | Three-engine production E2E green on the first run              | `npm run e2e` in Chromium, Firefox and WebKit (pinned Playwright container, zero retries)                                                   | **Pass** (`483/483`, CI attempt 1)                        |
| 7     | Three-engine Storybook browser suite and static build green     | `npm run test-storybook` (9 CI shards) + `npm run build-storybook`                                                                          | **Pass** (`474/474`, CI attempt 1)                        |
| 8     | Zero static React Doctor warnings and errors                    | `npm run doctor` (pinned `react-doctor@0.9.23`, telemetry off, `--blocking warning`)                                                        | **Does not count** (`0`, partly by renames: see the note) |
| 9     | Zero byte-identical default/dark skin pairs                     | Dark skins inherit `default` unless they differ; verified across all component folders                                                      | **Pass** (`0` identical pairs)                            |
| 10    | Zero browser-loaded stylesheets misclassified as certainly dead | `npm run dead` (Knip + framework mount-graph reachability scanner)                                                                          | **Pass** (`0` misclassified skins)                        |

## Reproducing checks locally

```sh
npm run check:static       # All 11 static, lint, type, style, invariant and lockfile gates
npm run test               # 777 Node framework/tooling tests + 568 Vitest unit tests
npm run build              # Production Vite build
npm run perf:gate          # 54-run render gate across Chromium, WebKit and Firefox
npm run perf:frames        # Long Animation Frames (LoAF), Event Timing and forced-layout trace
npm run doctor             # Static React Doctor scan (blocking on any warning)
npm run dead               # Knip + framework mount-graph dead-code scan
npm run e2e                # 161 Playwright E2E specs against the production build
npm run test-storybook     # 158 auto-generated stories across Chromium, Firefox and WebKit
npm run parity             # Computed-style parity between production build and Storybook
```

See [`perf/readme.md`](readme.md) for profiling options (`ENGINE`, `RUNS`, `CPU`, `TRACE`, `VISIT`) and [`.github/workflows/ci.yml`](../.github/workflows/ci.yml) / [`.github/workflows/flake-hunt.yml`](../.github/workflows/flake-hunt.yml) for the automated CI and nightly flake-hunt pipelines.
