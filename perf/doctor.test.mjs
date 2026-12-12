import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";

import {
  applyReviewedIgnores,
  REVIEWED_IGNORES,
  validateReviewedIgnore,
} from "./doctor.mjs";

const REPO_ROOT = path.join(import.meta.dirname, "..");

const VERIFIED_DIAGNOSTICS = [
  {
    filePath: "framework/runtime/command-bindings.tsx",
    line: 17,
    message:
      "`flushSync` forces an immediate update, which skips View Transitions and concurrent rendering.",
    rule: "no-flush-sync",
  },
  {
    filePath: "framework/runtime/handlers.ts",
    line: 40,
    message:
      "useMutation with no cache update here can leave your users looking at stale data after it runs.",
    rule: "query-mutation-missing-invalidation",
  },
  {
    filePath: "framework/runtime/statechart.ts",
    line: 543,
    message:
      "useState(bind()) re-runs bind() on every render & throws the result away.",
    rule: "rerender-lazy-state-init",
  },
  {
    filePath: "framework/runtime/statechart.ts",
    line: 599,
    message:
      "useState(bind()) re-runs bind() on every render & throws the result away.",
    rule: "rerender-lazy-state-init",
  },
  {
    filePath: "framework/runtime/writes.ts",
    line: 173,
    message:
      "useMutation with no cache update here can leave your users looking at stale data after it runs.",
    rule: "query-mutation-missing-invalidation",
  },
];

test("every reviewed ignore entry targets one existing file, symbol, evidence, and upstream issue draft", () => {
  assert.equal(REVIEWED_IGNORES.length, 4);

  for (const entry of REVIEWED_IGNORES) {
    validateReviewedIgnore(entry);
    const fullPath = path.join(REPO_ROOT, entry.filePath);
    assert.equal(existsSync(fullPath), true, `missing ${entry.filePath}`);
    const source = readFileSync(fullPath, "utf8");
    assert.match(source, new RegExp(`\\b${entry.symbol}\\b`));
  }
});

test("the 4 reviewed entries cover the 5 verified false positives with zero remaining and zero stale", () => {
  const result = applyReviewedIgnores(VERIFIED_DIAGNOSTICS);

  assert.equal(result.remaining.length, 0);
  assert.equal(result.ignored.length, 4);
  assert.equal(result.ignoredDiagnosticCount, 5);
  assert.equal(result.stale.length, 0);
});

test("unreviewed files, other rules, different messages, and excess occurrences stay unignored", () => {
  const extra = [
    {
      filePath: "src/components/app/render.tsx",
      line: 10,
      message:
        "useMutation with no cache update here can leave your users looking at stale data after it runs.",
      rule: "query-mutation-missing-invalidation",
    },
    {
      filePath: "framework/runtime/handlers.ts",
      line: 12,
      message:
        "`flushSync` forces an immediate update, which skips View Transitions and concurrent rendering.",
      rule: "no-flush-sync",
    },
    {
      filePath: "framework/runtime/statechart.ts",
      line: 610,
      message:
        "useState(compute()) re-runs compute() on every render & throws the result away.",
      rule: "rerender-lazy-state-init",
    },
    {
      filePath: "framework/runtime/statechart.ts",
      line: 620,
      message:
        "useState(bind()) re-runs bind() on every render & throws the result away.",
      rule: "rerender-lazy-state-init",
    },
    {
      filePath: "framework/runtime/writes.ts",
      line: 190,
      message:
        "useMutation with no cache update here can leave your users looking at stale data after it runs.",
      rule: "query-mutation-missing-invalidation",
    },
  ];

  const result = applyReviewedIgnores([...VERIFIED_DIAGNOSTICS, ...extra]);

  assert.equal(result.ignored.length, 4);
  assert.equal(result.stale.length, 0);
  assert.deepEqual(result.remaining, extra);
});

test("missing expected diagnostics surface as stale reviewed ignores", () => {
  const result = applyReviewedIgnores(VERIFIED_DIAGNOSTICS.slice(1));

  assert.equal(result.remaining.length, 0);
  assert.equal(result.ignored.length, 3);
  assert.equal(result.stale.length, 1);
  assert.equal(
    result.stale[0].entry.filePath,
    "framework/runtime/command-bindings.tsx",
  );
  assert.equal(result.stale[0].expected, 1);
  assert.equal(result.stale[0].matched, 0);
});

test("validateReviewedIgnore rejects patterns, folders, traversal, and duplicate targets", () => {
  const sample = REVIEWED_IGNORES[0];

  for (const invalidPath of [
    "framework/runtime/*.ts",
    "framework/runtime/**",
    "framework/runtime/",
    "framework/runtime",
    "../framework/runtime/handlers.ts",
    "/framework/runtime/handlers.ts",
  ]) {
    assert.throws(
      () => validateReviewedIgnore({ ...sample, filePath: invalidPath }),
      /one exact file/,
    );
  }

  assert.throws(
    () => applyReviewedIgnores([], [sample, sample]),
    /Duplicate reviewed ignore/,
  );
});
