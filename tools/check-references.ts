import { spawnSync } from "node:child_process";

const result = spawnSync(
  "git",
  [
    "grep",
    "--no-color",
    "--line-number",
    "--only-matching",
    "--word-regexp",
    "-I",
    "-E",
    "(G|L|T|Q|S|N|X|CONNECT|ASYNC|ENVIRONMENT|TOOLING|SESSION|SERVICE|I18N|ROUTE|FOLDER|CLIENT|STYLE|PRINCIPLE|ERROR|HANDLERS)-[0-9]+",
    "--",
    ".",
  ],
  { encoding: "utf8" },
);

if (result.error) throw result.error;

process.stderr.write(result.stdout || result.stderr);

process.exitCode = result.status === 1 ? 0 : 1;
