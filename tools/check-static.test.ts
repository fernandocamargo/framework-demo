import assert from "node:assert/strict";
import test from "node:test";

import {
  GENERATED_DEPENDENT_TASKS,
  GENERATORS,
  INDEPENDENT_TASKS,
  runPool,
  runStaticChecks,
} from "./check-static.ts";
import type { StaticTask, StaticTaskResult } from "./types.ts";

const ok = (task: StaticTask): Promise<StaticTaskResult> =>
  Promise.resolve({ code: 0, durationMs: 1, name: task.name, output: "" });

await test("runPool respects the concurrency cap and runs every task once", async () => {
  let active = 0;
  let peak = 0;
  const seen: string[] = [];

  const tasks: StaticTask[] = Array.from({ length: 6 }, (_, index) => ({
    args: [],
    command: "noop",
    name: `task-${index}`,
  }));

  const results = await runPool(tasks, 2, async (task) => {
    active += 1;
    peak = Math.max(peak, active);
    seen.push(task.name);
    await new Promise<void>((resolve) => {
      setTimeout(resolve, 10);
    });
    active -= 1;

    return { code: 0, durationMs: 10, name: task.name, output: "" };
  });

  assert.equal(peak, 2);
  assert.equal(results.length, 6);
  assert.equal(new Set(seen).size, 6);
});

await test("runStaticChecks runs generators once before dependent checks and covers every task", async () => {
  const order: string[] = [];

  const results = await runStaticChecks(4, async (task) => {
    order.push(task.name);

    return ok(task);
  });

  const expectedTotal =
    GENERATORS.length +
    GENERATED_DEPENDENT_TASKS.length +
    INDEPENDENT_TASKS.length;

  assert.equal(results.length, expectedTotal);

  const typesAt = order.indexOf("types");
  const storiesAt = order.indexOf("stories");

  for (const dependent of GENERATED_DEPENDENT_TASKS) {
    const dependentAt = order.indexOf(dependent.name);
    assert.ok(dependentAt > typesAt, `${dependent.name} runs after types`);
    assert.ok(dependentAt > storiesAt, `${dependent.name} runs after stories`);
  }
});

await test("runStaticChecks skips generated-dependent tasks when a generator fails", async () => {
  const executed: string[] = [];

  const results = await runStaticChecks(4, async (task) => {
    executed.push(task.name);

    return {
      code: task.name === "types" ? 1 : 0,
      durationMs: 1,
      name: task.name,
      output: task.name === "types" ? "types failed" : "",
    };
  });

  assert.equal(results.filter((result) => result.code !== 0).length, 1);

  for (const dependent of GENERATED_DEPENDENT_TASKS)
    assert.equal(
      executed.includes(dependent.name),
      false,
      `${dependent.name} is skipped when types fails`,
    );
});
