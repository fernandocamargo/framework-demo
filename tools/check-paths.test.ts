import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import {
  mkdirSync,
  mkdtempSync,
  renameSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";

await test("the path check rejects staged and case-only working-tree names", (t) => {
  const cwd = mkdtempSync(path.join(tmpdir(), "stockroom-paths-"));
  const checker = path.join(import.meta.dirname, "check-paths.ts");

  const git = (...args: string[]) =>
    execFileSync("git", args, { cwd, stdio: "ignore" });

  const check = () =>
    spawnSync(process.execPath, [checker], { cwd, encoding: "utf8" });

  t.after(() => rmSync(cwd, { force: true, recursive: true }));
  git("init", "--quiet");
  git("config", "core.ignorecase", "true");
  mkdirSync(path.join(cwd, "guide"));
  mkdirSync(path.join(cwd, "generated"));
  mkdirSync(path.join(cwd, ".agents/skills/statecharts"), { recursive: true });
  mkdirSync(path.join(cwd, ".github"), { recursive: true });
  writeFileSync(path.join(cwd, ".gitignore"), "/generated/\n");
  writeFileSync(path.join(cwd, ".github/CODEOWNERS"), "* @owner\n");
  writeFileSync(path.join(cwd, "AGENTS.md"), "");
  writeFileSync(path.join(cwd, "CLAUDE.md"), "");
  writeFileSync(path.join(cwd, ".agents/skills/statecharts/SKILL.md"), "");
  writeFileSync(path.join(cwd, "guide", "readme.md"), "");
  writeFileSync(path.join(cwd, "generated", "Ignored.md"), "");
  git("add", ".gitignore", "guide");
  assert.equal(check().status, 0);

  renameSync(path.join(cwd, "guide"), path.join(cwd, "temporary"));
  renameSync(path.join(cwd, "temporary"), path.join(cwd, "Guide"));
  writeFileSync(path.join(cwd, "Notes.md"), "");
  writeFileSync(path.join(cwd, "Guide/AGENTS.md"), "");
  git("add", "Notes.md");

  const result = check();

  assert.equal(result.status, 1);
  assert.match(result.stderr, /Guide\/readme\.md: rename to guide\/readme\.md/);
  assert.match(result.stderr, /Notes\.md: rename to notes\.md/);
  assert.match(result.stderr, /Guide\/AGENTS\.md: rename to guide\/agents\.md/);
  assert.doesNotMatch(result.stderr, /Ignored\.md/);
});
