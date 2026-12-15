import assert from "node:assert/strict";
import { test } from "node:test";

import { applyReviewedIgnores, validateReviewedIgnore } from "./doctor.mjs";

const finding = {
  filePath: "src/components/app/render.tsx",
  line: 12,
  message: "Finding text",
  rule: "no-example",
};

const review = {
  ...finding,
  occurrences: 1,
  reason: "The test case is intentional.",
  references: ["https://react.dev/"],
  ruleChecks: "Checks the example.",
  summary: "Example false positive",
  symbol: "App",
  upstreamIssue: { body: "Reproduction", title: "Example false positive" },
};

test("the Stockroom scan reports all findings without reviewed ignores", () => {
  const result = applyReviewedIgnores([finding]);

  assert.deepEqual(result.remaining, [finding]);
  assert.deepEqual(result.ignored, []);
  assert.deepEqual(result.stale, []);
});

test("reviewed ignores apply to the exact finding and occurrence count", () => {
  const extra = [
    { ...finding, filePath: "src/components/root/render.tsx" },
    { ...finding, rule: "other-rule" },
    { ...finding, message: "Different finding text" },
    { ...finding, line: 15 },
  ];

  const result = applyReviewedIgnores([finding, ...extra], [review]);

  assert.deepEqual(result.remaining, extra);
  assert.equal(result.ignoredDiagnosticCount, 1);
  assert.deepEqual(result.stale, []);
  assert.deepEqual(applyReviewedIgnores([], [review]).stale, [
    { entry: review, expected: 1, matched: 0 },
  ]);
});

test("reviewed ignores reject patterns, folders, traversal, and duplicate targets", () => {
  for (const filePath of [
    "src/*.tsx",
    "src/**",
    "src/",
    "src",
    "../app.tsx",
    "/app.tsx",
  ])
    assert.throws(
      () => validateReviewedIgnore({ ...review, filePath }),
      /one exact file/,
    );

  assert.throws(
    () => applyReviewedIgnores([], [review, review]),
    /Duplicate reviewed ignore/,
  );
});
