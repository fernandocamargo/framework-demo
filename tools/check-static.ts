import { spawn } from "node:child_process";
import { availableParallelism } from "node:os";
import path from "node:path";

import type { StaticTask, StaticTaskResult } from "./types.ts";

const bin = (name: string) =>
  path.resolve(import.meta.dirname, "..", "node_modules", ".bin", name);

export const GENERATORS: readonly StaticTask[] = [
  {
    args: [
      "framework/plugin/write-types.ts",
      "--root",
      "src",
      "--runtime",
      "framework/runtime/index.ts",
    ],
    command: process.execPath,
    name: "types",
  },
  {
    args: [
      "framework/storybook/write-stories.ts",
      "--config",
      "framework/storybook/config/stories.ts",
    ],
    command: process.execPath,
    name: "stories",
  },
];

export const INDEPENDENT_TASKS: readonly StaticTask[] = [
  {
    args: ["framework/plugin/check-transforms.ts"],
    command: process.execPath,
    name: "check:transforms",
  },
  {
    args: ["framework/typescript/check-source.ts"],
    command: process.execPath,
    name: "check:source",
  },
  {
    args: ["tools/style-ownership.ts"],
    command: process.execPath,
    name: "check:styles",
  },
  {
    args: ["--test", "tools/check-initial-entry.test.ts"],
    command: process.execPath,
    name: "check:initial-entry:test",
  },
  {
    args: ["tools/check-initial-entry.ts"],
    command: process.execPath,
    name: "check:initial-entry",
  },
  {
    args: ["--test", "tools/check-references.test.ts"],
    command: process.execPath,
    name: "check:references:test",
  },
  {
    args: ["tools/check-references.ts"],
    command: process.execPath,
    name: "check:references",
  },
  {
    args: ["--test", "tools/check-playwright-image.test.ts"],
    command: process.execPath,
    name: "check:playwright-image:test",
  },
  {
    args: ["tools/check-playwright-image.ts"],
    command: process.execPath,
    name: "check:playwright-image",
  },
  {
    args: ["--test", "tools/check-packages.test.ts"],
    command: process.execPath,
    name: "check:packages",
  },
  {
    args: ["--test", "tools/check-static.test.ts"],
    command: process.execPath,
    name: "check:static:test",
  },
  {
    args: ["tools/check-state-tests.ts"],
    command: process.execPath,
    name: "check:state-tests",
  },
  {
    args: ["--test", "tools/check-route-e2e.test.ts"],
    command: process.execPath,
    name: "check:route-e2e:test",
  },
  {
    args: ["tools/check-route-e2e.ts"],
    command: process.execPath,
    name: "check:route-e2e",
  },
  {
    args: ["tools/check-paths.ts"],
    command: process.execPath,
    name: "lint:paths",
  },
  {
    args: [
      "--path",
      "package-lock.json",
      "--allowed-hosts",
      "npm",
      "--validate-https",
    ],
    command: bin("lockfile-lint"),
    name: "check:lockfile",
  },
  {
    args: ["--check"],
    command: bin("oxfmt"),
    name: "format:check",
  },
];

export const GENERATED_DEPENDENT_TASKS: readonly StaticTask[] = [
  {
    args: [
      "framework/typescript/check.cjs",
      "-p",
      ".cache/framework/tsconfig.json",
    ],
    command: process.execPath,
    name: "typecheck:app",
  },
  {
    args: [
      ".",
      "--ignore-pattern",
      ".cache/framework/stories/",
      "--max-warnings=0",
    ],
    command: bin("eslint"),
    name: "lint:eslint",
  },
  {
    args: ["--deny-warnings"],
    command: bin("oxlint"),
    name: "lint:oxlint",
  },
  {
    args: ["-p", "tsconfig.node.json"],
    command: bin("tsc"),
    name: "typecheck:node",
  },
  {
    args: ["-p", "tsconfig.javascript.json"],
    command: bin("tsc"),
    name: "typecheck:javascript",
  },
];

export const runTask = (task: StaticTask): Promise<StaticTaskResult> =>
  new Promise((resolve) => {
    const started = performance.now();
    const chunks: string[] = [];

    const child = spawn(task.command, [...task.args], {
      env: process.env,
      stdio: ["ignore", "pipe", "pipe"],
    });

    const record = (chunk: Buffer) => {
      chunks.push(chunk.toString("utf8"));
    };

    child.stdout.on("data", record);
    child.stderr.on("data", record);

    child.on("error", (cause) => {
      resolve({
        code: 1,
        durationMs: performance.now() - started,
        name: task.name,
        output: `${chunks.join("")}${cause.message}\n`,
      });
    });

    child.on("close", (code) => {
      resolve({
        code: code ?? 1,
        durationMs: performance.now() - started,
        name: task.name,
        output: chunks.join(""),
      });
    });
  });

export const runPool = async (
  tasks: readonly StaticTask[],
  concurrency: number,
  execute: (task: StaticTask) => Promise<StaticTaskResult> = runTask,
): Promise<StaticTaskResult[]> => {
  const results: StaticTaskResult[] = [];
  let cursor = 0;

  const worker = async () => {
    while (cursor < tasks.length) {
      const task = tasks[cursor];
      cursor += 1;

      if (!task) continue;
      results.push(await execute(task));
    }
  };

  const count = Math.max(1, Math.min(concurrency, tasks.length));

  await Promise.all(Array.from({ length: count }, worker));

  return results;
};

export const runStaticChecks = async (
  concurrency = Math.min(
    4,
    Math.max(2, Math.floor(availableParallelism() / 2)),
  ),
  execute: (task: StaticTask) => Promise<StaticTaskResult> = runTask,
): Promise<StaticTaskResult[]> => {
  const generatorResults = await Promise.all(GENERATORS.map(execute));
  const generatorsOk = generatorResults.every((result) => result.code === 0);

  const followUp = generatorsOk
    ? [...GENERATED_DEPENDENT_TASKS, ...INDEPENDENT_TASKS]
    : [...INDEPENDENT_TASKS];

  const remainingResults = await runPool(followUp, concurrency, execute);

  return [...generatorResults, ...remainingResults];
};

const formatDuration = (ms: number) => `${(ms / 1000).toFixed(2)}s`;

if (import.meta.main) {
  const started = performance.now();
  const results = await runStaticChecks();
  const failures = results.filter((result) => result.code !== 0);
  const total = performance.now() - started;

  for (const result of failures) {
    process.stderr.write(
      `\n=== FAILED: ${result.name} (${formatDuration(result.durationMs)}, exit ${result.code}) ===\n`,
    );

    if (result.output.trim()) process.stderr.write(`${result.output.trim()}\n`);
  }

  const slowest = [...results]
    .sort((left, right) => right.durationMs - left.durationMs)
    .slice(0, 5)
    .map((result) => `${result.name} ${formatDuration(result.durationMs)}`)
    .join(", ");

  process.stdout.write(
    `Static checks: ${results.length - failures.length}/${results.length} passed in ${formatDuration(total)} (slowest: ${slowest}).\n`,
  );

  if (failures.length) process.exitCode = 1;
}
