#!/usr/bin/env node
import { run, runtime } from "../src/plugin.js";

const { code, output } = run(process.argv.slice(2), process.cwd(), runtime);

process.stdout.write(`${output}\n`);

process.exitCode = code;
