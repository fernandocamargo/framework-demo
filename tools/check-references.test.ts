import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import type { TestContext } from "node:test";

export const families = [
  "G",
  "L",
  "T",
  "Q",
  "S",
  "N",
  "X",
  "CONNECT",
  "ASYNC",
  "ENVIRONMENT",
  "TOOLING",
  "SESSION",
  "SERVICE",
  "I18N",
  "ROUTE",
  "FOLDER",
  "CLIENT",
  "STYLE",
  "PRINCIPLE",
  "ERROR",
  "HANDLERS",
];

export const assemble = (family: string) => `${family}-123`;

export const runGit = (directory: string, ...argumentsPassed: string[]) =>
  execFileSync("git", argumentsPassed, { cwd: directory, stdio: "ignore" });

export const check = (directory: string) =>
  spawnSync(
    process.execPath,
    [path.join(import.meta.dirname, "check-references.ts")],
    { cwd: directory, encoding: "utf8" },
  );

export const remove = (directory: string) =>
  rmSync(directory, { force: true, recursive: true });

export const prepare = (context: TestContext) => {
  const directory = mkdtempSync(path.join(tmpdir(), "stockroom-references-"));
  context.after(remove.bind(undefined, directory));
  runGit(directory, "init", "--quiet");

  return directory;
};

export const describe = (reference: string) => `guide.txt:2:${reference}`;

export const checkTracked = (context: TestContext) => {
  const directory = prepare(context);
  const references = families.map(assemble);
  writeFileSync(path.join(directory, "guide.txt"), "Public documentation.\n");
  runGit(directory, "add", "guide.txt");
  writeFileSync(
    path.join(directory, "guide.txt"),
    `Public documentation.\n${references.join(" ")}\n`,
  );

  const result = check(directory);

  assert.equal(result.status, 1);
  assert.deepEqual(result.stderr.trim().split("\n"), references.map(describe));
  assert.equal(result.stdout, "");
};

export const checkIgnored = (context: TestContext) => {
  const directory = prepare(context);
  const reference = assemble("G");
  writeFileSync(
    path.join(directory, "guide.txt"),
    `UTF-8\nprefix${reference}\n${reference}suffix\n`,
  );
  writeFileSync(path.join(directory, "untracked.txt"), reference);
  writeFileSync(path.join(directory, ".gitignore"), "ignored.txt\n");
  writeFileSync(path.join(directory, "ignored.txt"), reference);
  writeFileSync(path.join(directory, "image.bin"), `\0${reference}\n`);
  runGit(directory, "add", "guide.txt", ".gitignore", "image.bin");

  const result = check(directory);

  assert.equal(result.status, 0);
  assert.equal(result.stderr, "");
};

export const checkFailure = (context: TestContext) => {
  const directory = mkdtempSync(path.join(tmpdir(), "stockroom-references-"));
  context.after(remove.bind(undefined, directory));

  const result = check(directory);

  assert.equal(result.status, 1);
  assert.match(result.stderr, /not a git repository/);
};

await test(
  "the reference check reports every family in tracked text",
  checkTracked,
);

await test(
  "the reference check ignores binary and untracked files and other names",
  checkIgnored,
);

await test(
  "the reference check fails when Git cannot inspect files",
  checkFailure,
);
