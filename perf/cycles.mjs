// Drives the flow in perf/steps.mjs through the build perf/vite.config.ts makes, and counts, per
// step, the render cycles it costs:
// - calls: every consumer render component call, and `thrown`, those React did not commit;
// - framework: committed consumer render components and unchanged-output rerenders;
// - plumbing: folder entries and chart owners;
// - other: every other component (react-aria's, the shell's);
// - unmounts: every component React removes, including framework views whose inner state is lost.
// With DETAIL=1, each group that changed nothing says which framework component it is inside of.
// It also reports a miss for each check that failed right after `idle()`.
//
//   npm run perf                      builds, then runs the flow once in Chromium
//   node perf/cycles.mjs              runs it again on the last build
//   [LABEL=name] [RUNS=3] [CPU=4] [ENGINE=chromium|webkit|firefox] [DETAIL=1] [PORT=5190]
//
// CHROMIUM and WEBKIT may name browser executables, as for the end-to-end tests. Writes
// perf/out/<LABEL>/cycles.json (first run), cycles-<ordinal>.json (later runs), summary.txt,
// and runs.json: each run's trace path, visit totals and separate further totals, which the gate reads.

import { chromium, firefox, webkit } from "@playwright/test";
import {
  createReadStream,
  existsSync,
  readFileSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { createServer } from "node:http";
import path from "node:path";

import { mockReport } from "../e2e/fixtures/report.ts";
import { enter } from "../e2e/fixtures/session.ts";
import { mockStock } from "../e2e/fixtures/stock.ts";
import { writeEvidence } from "./evidence.mjs";
import { MAP_COLD, MAP_STEPS, mockMaps } from "./maps.mjs";
import { REPORT_COLD, STEPS as REPORT_STEPS } from "./steps.mjs";
import { STOCK_COLD, STOCK_STEPS } from "./stock.mjs";
import { seededStep, select } from "./visits.mjs";

const env = process.env;
const port = Number(env.PORT ?? 5190);
const runs = Number(env.RUNS ?? 1);
const cpu = Number(env.CPU ?? 1);
const engine = env.ENGINE ?? "chromium";
const label = env.LABEL ?? "current";
const [flow] = select(env.VISIT);

// SEED="pt-BR/dark" makes the visit a first one in that locale and skin, its first step only.
const seed = env.SEED?.split("/");

const COLD =
  flow === "maps" ? MAP_COLD : flow === "stock" ? STOCK_COLD : REPORT_COLD;

const STEPS = seed
  ? [seededStep(seed, COLD)]
  : flow === "maps"
    ? MAP_STEPS
    : flow === "stock"
      ? STOCK_STEPS
      : REPORT_STEPS;

/** Runs in the page before the app: the session as a visitor who chose this locale and skin. */
export function seedSession([locale, skin]) {
  try {
    localStorage.setItem(
      "persist:stockroom-session",
      JSON.stringify({
        _persist: JSON.stringify({ rehydrated: true, version: 1 }),
        "settings/i18n/locale": JSON.stringify(locale),
        "settings/style/skin": JSON.stringify(skin),
      }),
    );
  } catch {
    // Storage refused: the visit then starts with the default session, and its checks fail.
  }
}

const here = (file) => path.join(import.meta.dirname, file);

const DIST = here("dist");

const PLUMBING = new Set([
  "LocalizedView",
  "StaticView",
  "View",
  "ViewBody",
  "Chart",
  "ChartView",
  "PinnedChart",
  "WithBoundaries",
  "Pending",
]);

// Show mounts the consumer's render component; folder entries and chart owners are plumbing.
const isRender = (component) =>
  component.frameworkRender ||
  (component.fn === "Show" && component.name !== component.fn);

const isPlumbing = (component) => PLUMBING.has(component.fn);

const recorder = readFileSync(here("recorder.js"), "utf8");

if (!existsSync(path.join(DIST, "index.html")))
  throw new Error(
    "No perf build: run `npm run perf`, or `npx vite build --config perf/vite.config.ts`",
  );

const TYPES = {
  ".css": "text/css",
  ".html": "text/html",
  ".js": "text/javascript",
  ".json": "application/json",
  ".mjs": "text/javascript",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
};

const server = createServer((request, response) => {
  const url = new URL(request.url ?? "/", "http://localhost");
  let file = path.join(DIST, decodeURIComponent(url.pathname));

  if (
    !file.startsWith(DIST) ||
    !existsSync(file) ||
    statSync(file).isDirectory()
  )
    file = path.join(DIST, "index.html");
  response.writeHead(200, {
    "content-type": TYPES[path.extname(file)] ?? "application/octet-stream",
  });
  createReadStream(file).pipe(response);
});

await new Promise((resolve) => {
  server.listen(port, resolve);
});

const base = `http://localhost:${port}`;

async function run() {
  const type = { chromium, firefox, webkit }[engine];

  if (!type) throw new Error(`Unknown browser engine: ${engine}`);
  const executablePath = env[engine.toUpperCase()];
  const browser = await type.launch(executablePath ? { executablePath } : {});

  const page = await browser.newPage({
    viewport: { height: 1000, width: 1400 },
  });

  page.setDefaultTimeout(10_000);
  // Keep external traffic out of the render count. The fixtures supply both provider responses.
  await page.route(
    (url) => url.hostname !== "localhost",
    (route) => route.abort(),
  );
  await mockReport(page);
  await page.goto(base + "/report");
  await enter(page);

  if (flow === "stock") await mockStock(page);

  const updateQuake = flow === "maps" ? await mockMaps(page) : undefined;

  await page.addInitScript(recorder);

  if (seed) await page.addInitScript(seedSession, seed);

  if (cpu > 1 && engine === "chromium")
    await (
      await page.context().newCDPSession(page)
    ).send("Emulation.setCPUThrottlingRate", { rate: cpu });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  const results = [];

  const waitForStep = async (step, page) => {
    const deadline = Date.now() + 10_000;

    while (Date.now() < deadline) {
      if (await step.check(page).catch(() => false)) return true;
      await page.waitForTimeout(16);
    }

    return false;
  };

  for (const step of STEPS) {
    await page
      .evaluate((name) => (window.__phase = name), step.name)
      .catch(() => undefined);
    // A navigation starts a new document, whose recorder starts the phase at 'load'.
    await page.addInitScript((name) => (window.__phase = name), step.name);

    const started = Date.now();
    await step.act(page, base, updateQuake);
    await page.waitForFunction(() => Boolean(window.__framework?.idle));
    await page.evaluate(() => window.__framework.idle());
    const ok = await waitForStep(step, page);

    if (ok) await page.evaluate(() => window.__framework.idle());
    const idleAt = Date.now() - started;
    results.push({ idleAt, name: step.name, ok });
  }

  await page.waitForTimeout(300);

  // Both at once: a commit between two reads would leave its calls without it.
  const { calls, commits, executions, unmounts } = await page.evaluate(() => ({
    calls: window.__calls,
    commits: window.__renders,
    executions: window.__executions ?? [],
    unmounts: window.__unmounts ?? [],
  }));

  await browser.close();

  return { calls, commits, errors, executions, results, unmounts };
}

const summarize = ({ calls, commits, results, unmounts }) =>
  results.map((step) => {
    const components = commits
      .filter((commit) => commit.phase === step.name)
      .flatMap((commit) => commit.components);

    const count = (filter) => {
      const list = components.filter(filter);
      const again = list.filter((component) => !component.mounted);

      return {
        again: again.length,
        mounted: list.length - again.length,
        unchanged: again.filter((component) => !component.dom),
      };
    };

    return {
      ...step,
      calls: calls.filter((call) => call.phase === step.name && !call.suspend)
        .length,
      commits: commits.filter((commit) => commit.phase === step.name).length,
      framework: count(isRender),
      other: count(
        (component) => !isRender(component) && !isPlumbing(component),
      ),
      plumbing: count(isPlumbing),
      suspends: calls.filter((call) => call.phase === step.name && call.suspend)
        .length,
      thrown: calls.filter(
        (call) => call.phase === step.name && !call.suspend && !call.kept,
      ).length,
      time: components.reduce((sum, component) => sum + component.self, 0),
      unmounts: unmounts.filter((unmount) => unmount.phase === step.name),
      wasted: components
        .filter((component) => !component.mounted && !component.dom)
        .reduce((sum, component) => sum + component.self, 0),
    };
  });

const all = [];
const summaries = [];

try {
  for (let index = 0; index < runs; index++) {
    const trace = await run();
    all.push(trace);
    summaries.push(summarize(trace));
    writeEvidence(here(`out/${label}`), all, summaries, STEPS);
  }
} finally {
  server.close();
}

const median = (values) =>
  [...values].sort((a, b) => a - b)[Math.floor(values.length / 2)];

const lines = [];

const say = (line) => {
  lines.push(line);
  console.log(line);
};

say(
  `## ${label}: ${engine}, CPU x${cpu}, ${runs} run(s); counts from the first run`,
);

say(
  "step                            idle ms  miss  calls thrown | fw new again no-change | fw unmount all | plumbing again no-change | other new again no-change |  ms  wasted",
);

const blank = () => ({
  calls: 0,
  fwAgain: 0,
  fwNew: 0,
  fwUnchanged: 0,
  fwUnmounts: 0,
  misses: 0,
  otherAgain: 0,
  otherUnchanged: 0,
  steps: 0,
  thrown: 0,
  time: 0,
  unmounts: 0,
  wasted: 0,
});

// The visit's steps and the further ones are totalled apart.
const visit = blank();
const further = blank();

const cell = (value, width) => String(value).padStart(width);

summaries[0].forEach((step, index) => {
  const misses = summaries.filter((summary) => !summary[index].ok).length;
  const totals = STEPS[index].further ? further : visit;
  totals.steps += 1;
  totals.calls += step.calls;
  totals.thrown += step.thrown;
  totals.fwNew += step.framework.mounted;
  totals.fwAgain += step.framework.again;
  totals.fwUnchanged += step.framework.unchanged.length;
  totals.fwUnmounts += step.unmounts.filter(
    (unmount) => unmount.framework,
  ).length;
  totals.unmounts += step.unmounts.length;
  totals.otherAgain += step.other.again;
  totals.otherUnchanged += step.other.unchanged.length;
  totals.misses += misses;
  totals.time += step.time;
  totals.wasted += step.wasted;
  say(
    `${step.name.padEnd(31)} ${cell(median(summaries.map((summary) => summary[index].idleAt)), 7)} ${cell(`${misses}/${runs}`, 5)} ${cell(step.calls, 6)} ${cell(step.thrown, 6)} |` +
      ` ${cell(step.framework.mounted, 6)} ${cell(step.framework.again, 5)} ${cell(step.framework.unchanged.length, 9)} |` +
      ` ${cell(step.unmounts.filter((unmount) => unmount.framework).length, 11)} ${cell(step.unmounts.length, 4)} |` +
      ` ${cell(step.plumbing.again, 14)} ${cell(step.plumbing.unchanged.length, 9)} |` +
      ` ${cell(step.other.mounted, 9)} ${cell(step.other.again, 5)} ${cell(step.other.unchanged.length, 9)} |` +
      ` ${cell(step.time.toFixed(1), 5)} ${cell(step.wasted.toFixed(1), 7)}`,
  );

  if (env.DETAIL === "1") {
    const byName = new Map();

    for (const component of [
      ...step.framework.unchanged,
      ...step.other.unchanged,
    ]) {
      const cause =
        component.why?.cause === "props"
          ? `props ${component.why.changed.map((change) => `${change.key}${change.sameValue ? "≈" : ""}`).join(",")}`
          : component.why?.cause === "own"
            ? `own${component.why.hooks?.length ? ` hooks ${component.why.hooks.join(",")}` : ""}${component.why.contexts?.length ? ` contexts ${component.why.contexts.join(",")}` : ""}`
            : component.why?.cause;

      const key = `${isRender(component) ? "" : `  (in ${(component.within || "the shell").replace("components/", "")}) `}${component.name} ← ${cause}`;
      byName.set(key, (byName.get(key) ?? 0) + 1);
    }

    for (const [key, value] of [...byName]
      .sort((a, b) => b[1] - a[1])
      .slice(0, Number(env.TOP ?? 8)))
      say(`      ${String(value).padStart(4)}× ${key}`);
  }

  if (step.unmounts.length)
    say(
      `      unmounted: ${step.unmounts.map(({ framework, name, within }) => `${framework ? "view" : within ? `in ${within}` : "root"} ${name}`).join(", ")}`,
    );
});

const total = (name, totals) =>
  say(
    `${name}: ${totals.steps} steps, ${totals.misses} misses; ${totals.calls} render calls, ${totals.thrown} of them thrown away; framework mounted ${totals.fwNew}, rendered again ${totals.fwAgain}, ${totals.fwUnchanged} with no change; ` +
      `framework unmounted ${totals.fwUnmounts}, all components unmounted ${totals.unmounts}; other rendered again ${totals.otherAgain}, ${totals.otherUnchanged} with no change; render time ${totals.time.toFixed(1)} ms, ${totals.wasted.toFixed(1)} ms of it changing nothing`,
  );

total(flow, visit);

if (further.steps) total("further", further);

// Counts move a little from one run of a build to the next (which of react-aria's commits fall in a
// wait, which step a late commit lands in): the visit's totals of every run, for telling a change from that.
if (runs > 1) {
  const each = (pick) =>
    summaries
      .map((summary) =>
        summary
          .filter((_, index) => !STEPS[index].further)
          .reduce((sum, step) => sum + pick(step), 0),
      )
      .join(", ");

  say(
    `each run's visit: render calls ${each((step) => step.calls)}; thrown away ${each((step) => step.thrown)}; framework rendered again ${each((step) => step.framework.again)}, with no change ${each((step) => step.framework.unchanged.length)}; framework unmounted ${each((step) => step.unmounts.filter((unmount) => unmount.framework).length)}; other rendered again ${each((step) => step.other.again)}, with no change ${each((step) => step.other.unchanged.length)}`,
  );
}

// Each run's executions of the framework's own components, by function, and the components React
// committed in each bucket (mounted and again), for the visit and for the further steps apart.
{
  const isFurther = new Map(
    STEPS.map((step) => [step.name, Boolean(step.further)]),
  );

  const part = (run, summary, further) => {
    const executed = {};

    for (const { fn, phase } of run.executions)
      if ((isFurther.get(phase) ?? false) === further)
        executed[fn] = (executed[fn] ?? 0) + 1;

    const steps = summary.filter(
      (_, index) => Boolean(STEPS[index].further) === further,
    );

    const sum = (pick) => steps.reduce((total, step) => total + pick(step), 0);

    const committed = (bucket) => ({
      again: sum((step) => step[bucket].again),
      mounted: sum((step) => step[bucket].mounted),
      unchanged: sum((step) => step[bucket].unchanged.length),
    });

    return {
      calls: sum((step) => step.calls),
      committed: {
        framework: committed("framework"),
        other: committed("other"),
        plumbing: committed("plumbing"),
      },
      executed,
      frameworkUnmounts: sum(
        (step) => step.unmounts.filter((unmount) => unmount.framework).length,
      ),
      misses: sum((step) => (step.ok ? 0 : 1)),
      suspends: sum((step) => step.suspends),
      thrown: sum((step) => step.thrown),
      unmounts: sum((step) => step.unmounts.length),
    };
  };

  writeFileSync(
    here(`out/${label}/buckets.json`),
    `${JSON.stringify(
      all.map((run, index) => ({
        errors: run.errors,
        further: part(run, summaries[index], true),
        visit: part(run, summaries[index], false),
      })),
      null,
      1,
    )}\n`,
  );
}

if (all.some((run) => run.errors.length))
  say(
    `page errors: ${[...new Set(all.flatMap((run) => run.errors))].join(" | ")}`,
  );

writeFileSync(here(`out/${label}/summary.txt`), `${lines.join("\n")}\n`);
