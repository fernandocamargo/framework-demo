# Render cycles

The fixture flow opens the report with a query string, clicks the Report link, and goes back in browser history. `perf/steps.mjs` defines the checks. Each step waits for tracked promises, then polls its explicit page check before moving on.

`npm run perf` builds the app with React's profiling build (`perf/vite.config.ts`) and records the flow in headless Chromium. Set `ENGINE=chromium|webkit|firefox`, `RUNS=3`, `LABEL=name`, `DETAIL=1`, or `CPU=4` when running `node perf/cycles.mjs` against the last perf build. Results go to `perf/out/<LABEL>/`.

The recorder counts:

- **calls**: executions of the actual consumer render functions, including calls React discarded before commit. Earlier traces counted calls of the removed `Show` wrapper. The test build adds a React Profiler child to tie each call to a commit.
- **framework**: committed consumer render components, separating mounts from rerenders and rerenders whose output changed nothing;
- **other**: library and shell components, measured the same way;
- **unmounts**: removed component fibers, including framework views whose local state is discarded;
- **misses**: failed page checks after the framework reports idle.

A change is an attribute, text, live form property, or node addition/removal that differs from the previous commit. `node perf/walk.mjs perf/out/<label>/cycles.json` expands a trace by step and cause group; `node perf/walk.mjs --self-check` checks the grouping logic.

`npm run perf:gate` runs both routes three times in Chromium, WebKit, and Firefox, then each as a first visit in pt-BR with the dark skin (its first step only: where discarded renders showed). Each flow requires zero discarded calls, unchanged consumer rerenders, and component unmounts after startup. Report permits zero consumer rerenders on its query and history transitions. Maps tests a metadata-only revision, older data, and selecting the revised quake. Only Seismic can rerender after startup, during selection. Set `VISIT=report` or `VISIT=maps` to run one route. The gate does not count how React reveals its Suspense boundaries: that is React's own behaviour. Evidence is under `perf/out/gate-<engine>-<visit>[-N]/`.

`npm run perf:frames` measures long animation frames, forced style/layout work, and interactions without render instrumentation; it runs three times by default. `npm run doctor` runs the static React Doctor scan after applying the compiler's Fast Refresh naming transform to a temporary copy. `node perf/doctor.mjs runtime` scans this report flow, but its invalidation tracing adds overhead to timing.

## Compiler and CI concurrency

One local CPU profile recorded a 302 ms Vite build. Route discovery, layer analysis, and ICU compilation each accounted for single-digit milliseconds of sampled time. The framework type check took about 1.3 s, with most samples inside TypeScript.

Revisit compiler parallelism when a larger project shows slow edit-to-refresh times. Measure repeated folder analysis first. If independent AST jobs still dominate, a bounded Node worker pool can return analysis or emitted source while Vite owns its module graph and HMR. Effect fibers can coordinate the work. The browser runtime has no comparable CPU-heavy framework task in this baseline.

The render gate runs Chromium, WebKit, and Firefox serially. To shorten CI wall time, run each engine on a separate runner and keep the repetitions within an engine serial. That preserves isolated timing and the same render assertions.
