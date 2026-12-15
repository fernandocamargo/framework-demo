import {
  compileRender,
  rootOf,
} from "@everything-dies/death-by-a-thousand-cuts/plugin";
import framework from "@everything-dies/death-by-a-thousand-cuts/plugin";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { test } from "node:test";

import { gateLabel, writeEvidence } from "./evidence.mjs";
import { MAP_STEPS } from "./maps.mjs";
import { STEPS } from "./steps.mjs";
import { isUnexpectedRender, STOCK_COLD, STOCK_STEPS } from "./stock.mjs";
import { totalsOf } from "./totals.mjs";
import { select } from "./visits.mjs";
import { countRenders } from "./vite.config.ts";

const steps = STEPS.slice(0, 3);
const names = steps.map((step) => step.name);

const component = {
  dom: false,
  fn: "Button",
  mounted: false,
  name: "Button",
  within: "components/app",
};

const trace = (first) => ({
  calls: [
    ...Array.from({ length: 2 }, () => ({
      kept: true,
      path: "components/app",
      phase: names[first],
    })),
    { kept: false, path: "components/app", phase: "load" },
  ],
  commits: [
    { components: [component], phase: names[first] },
    { components: [], phase: names[1 - first] },
  ],
  errors: ["page error"],
  results: names.map((name, index) => ({ name, ok: index !== 2 })),
});

const summary = (first) =>
  names.map((name, index) => ({
    calls: index === first ? 2 : 0,
    framework: { again: 0, unchanged: [] },
    ok: index !== 2,
    other: {
      again: index === first ? 1 : 0,
      unchanged: index === first ? [component] : [],
    },
    thrown: 0,
    unmounts: [],
  }));

const read = (file) => JSON.parse(readFileSync(file, "utf8"));

const walk = (file) =>
  JSON.parse(
    execFileSync(process.execPath, [
      path.join(import.meta.dirname, "walk.mjs"),
      file,
    ]),
  );

test("each ordinal keeps its own walkable trace, including failures and events outside steps", () => {
  const directory = mkdtempSync(path.join(tmpdir(), "perf-evidence-"));
  const traces = [trace(0), trace(1)];

  try {
    writeEvidence(directory, traces.slice(0, 1), [summary(0)], steps);
    assert.deepEqual(read(path.join(directory, "cycles.json")), traces[0]);

    writeEvidence(directory, traces, [summary(0), summary(1)], steps);
    const runs = read(path.join(directory, "runs.json"));

    assert.deepEqual(
      runs.map(({ ordinal, trace, ...totals }) => [ordinal, trace, totals]),
      [
        [1, "cycles.json", totalsOf(summary(0), steps, traces[0].errors)],
        [2, "cycles-2.json", totalsOf(summary(1), steps, traces[1].errors)],
      ],
    );
    assert.deepEqual(
      totalsOf(summary(0), steps, traces[0].errors),
      totalsOf(summary(1), steps, traces[1].errors),
    );
    assert.deepEqual(runs[0].calls, runs[1].calls);
    assert.deepEqual(runs[0].otherAgain, runs[1].otherAgain);
    assert.deepEqual(runs[0].further, runs[1].further);
    assert.equal(runs[0].misses, 1);
    assert.equal(runs[0].further.steps, 0);
    assert.deepEqual(runs[1].errors, ["page error"]);

    for (const [index, run] of runs.entries()) {
      const file = path.join(directory, run.trace);
      assert.deepEqual(read(file), traces[index]);
      const walked = walk(file);
      assert.equal(walked.clean, false);
      assert.deepEqual(walked.errors, ["page error"]);
      assert.equal(walked.sections[0].misses, 1);
      assert.equal(walked.steps[index].calls, 2);
      assert.equal(walked.steps[1 - index].commits, 1);
      assert.equal(walked.outsideSteps.calls, 1);
    }
  } finally {
    rmSync(directory, { force: true, recursive: true });
  }
});

test("gate iterations keep their earlier evidence", () => {
  const directory = mkdtempSync(path.join(tmpdir(), "perf-gate-evidence-"));

  try {
    const first = path.join(directory, gateLabel("chromium", "report", 1));
    const second = path.join(directory, gateLabel("chromium", "report", 2));
    assert.equal(path.basename(first), "gate-chromium-report");
    assert.notEqual(first, second);
    writeEvidence(first, [trace(0)], [summary(0)], steps);
    writeEvidence(second, [trace(1)], [summary(1)], steps);
    assert.deepEqual(read(path.join(first, "cycles.json")), trace(0));
    assert.deepEqual(read(path.join(second, "cycles.json")), trace(1));
  } finally {
    rmSync(directory, { force: true, recursive: true });
  }
});

// The slop scan of 2026-11-30: the walk knew the Report's steps only and stopped on
// every Maps trace.
test("the walk reads a Maps trace", () => {
  const directory = mkdtempSync(path.join(tmpdir(), "perf-walk-maps-"));
  const file = path.join(directory, "cycles.json");

  try {
    writeFileSync(
      file,
      JSON.stringify({
        calls: [],
        commits: [],
        errors: [],
        results: [{ name: MAP_STEPS[0].name, ok: true }],
      }),
    );
    assert.deepEqual(walk(file).steps.map(nameOf), [MAP_STEPS[0].name]);
  } finally {
    rmSync(directory, { force: true, recursive: true });
  }
});

export function nameOf(step) {
  return step.name;
}

export const verifyProfiler = (context) => {
  const root = rootOf(context, {
    "components/plain/render.tsx":
      'export const folder = 1; export const FrameworkRender = 2; export { heading } from "./shared"; export default () => null;',
    "components/plain/shared.ts": 'export const heading = "Heading";',
  });

  const plugin = framework({ cwd: root, root, runtime: "runtime.ts" });
  const code = compileRender(plugin, path.join(root, "components/plain"));

  assert.ok(code);

  const profiled = countRenders.transform(
    code,
    path.resolve("src/components/plain/render.tsx"),
  );

  assert.ok(profiled);
  assert.match(profiled.code, /export const folder = 1/);
  assert.match(profiled.code, /export \{ heading \} from/);
  assert.match(profiled.code, /FrameworkRender_\.__frameworkRender = true/);
  assert.match(profiled.code, /globalThis\.__renderCall/);
  assert.doesNotMatch(profiled.code, /\bfolder\.__frameworkRender/);
};

test(
  "the profiler finds the reserved render beside authored folder exports and re-exports",
  verifyProfiler,
);

export const verifyVisits = () => {
  assert.deepEqual(select(undefined), ["report", "maps", "stock"]);
  assert.deepEqual(select("stock"), ["stock"]);
  assert.throws(select.bind(undefined, "unknown"), /Unknown VISIT: unknown/);
  assert.equal(STOCK_STEPS[0], STOCK_COLD);
  assert.equal(STOCK_STEPS[1].name, "change Stock color mode");
};

test(
  "the gate rejects unknown visits and includes a Stock cold visit and color mode change",
  verifyVisits,
);

export const verifyStockRenders = () => {
  const cold = STOCK_COLD.name;
  const call = { kept: true, path: "components/app/routes/stock", phase: cold };

  assert.equal(isUnexpectedRender(cold, call), false);
  assert.equal(
    isUnexpectedRender(cold, { ...call, phase: "change Stock color mode" }),
    true,
  );
  assert.equal(
    isUnexpectedRender(cold, {
      ...call,
      path: "components/root",
      phase: "change Stock color mode",
    }),
    false,
  );
  assert.equal(
    isUnexpectedRender(cold, {
      ...call,
      path: "components/app/components/settings",
      phase: "change Stock color mode",
    }),
    false,
  );
  assert.equal(
    isUnexpectedRender(cold, {
      ...call,
      path: "components/app/components/settings/components/choice",
      phase: "change Stock color mode",
    }),
    false,
  );
  assert.equal(
    isUnexpectedRender(cold, {
      ...call,
      path: "components/app/components/settings-other",
      phase: "change Stock color mode",
    }),
    true,
  );
  assert.equal(
    isUnexpectedRender(cold, {
      ...call,
      kept: false,
      phase: "change Stock color mode",
    }),
    false,
  );
};

test(
  "Stock permits consumer renders during its cold visit and root and settings renders during its color mode change",
  verifyStockRenders,
);
