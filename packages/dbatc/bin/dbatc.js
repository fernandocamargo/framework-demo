#!/usr/bin/env node
import { run, runtime } from "@everything-dies/death-by-a-thousand-cuts/plugin";

const { code, output } = run(process.argv.slice(2), process.cwd(), runtime);

process.stdout.write(`${output}\n`);

process.exitCode = code;
