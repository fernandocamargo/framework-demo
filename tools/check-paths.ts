import { execFileSync } from "node:child_process";

export const instructionPaths = new Set([
  ".agents/skills/effect/SKILL.md",
  ".agents/skills/rxjs/SKILL.md",
  ".agents/skills/statecharts/SKILL.md",
  ".github/CODEOWNERS",
  "AGENTS.md",
  "CLAUDE.md",
]);

const files = execFileSync(
  "git",
  [
    "-c",
    "core.ignorecase=false",
    "ls-files",
    "--cached",
    "--exclude-standard",
    "--others",
    "-z",
  ],
  { encoding: "utf8" },
).split("\0");

for (const file of new Set(files)) {
  const lowercase = file.toLowerCase();

  if (file === lowercase || instructionPaths.has(file)) continue;

  process.stderr.write(
    `${file}: rename to ${lowercase}. File and folder names must be lowercase.\n`,
  );
  process.exitCode = 1;
}
