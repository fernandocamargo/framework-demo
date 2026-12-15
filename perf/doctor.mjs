// react-doctor over the app, without a person at the keyboard, and with nothing sent anywhere:
// one pinned version, run through npx (it is not a dependency), with its telemetry, its score API
// and its supply-chain lookups off.
//
//   node perf/doctor.mjs                         the static scan: findings by rule
//   node perf/doctor.mjs runtime [label] [first step] [last step]
//                                                the runtime scan (a Chrome trace) over the active
//                                                report flow, on the last perf build (`npm run perf` builds it)
//   [PORT=5191] [CDP=9334] [CHROMIUM=…]
//
// The runtime scan wants a terminal and an Enter, and its tab must be in front or the browser
// throttles it. So this starts a headless Chromium with remote debugging, runs react-doctor in a
// pseudo-terminal (Python's `pty`), plays perf/steps.mjs in react-doctor's own tab, then sends the
// Enter. Results go to perf/out/react-doctor/.
//
// Its trace keeps a stack for every element a change invalidates, which slows the page it
// measures: its long frames at a search and at a change of page are its own (perf/frames.mjs
// measures the same steps with nothing injected).

import folders from "@everything-dies/death-by-a-thousand-cuts/folders";
import { transformComponentIdentity } from "@everything-dies/death-by-a-thousand-cuts/plugin";
import { chromium } from "@playwright/test";
import { Predicate } from "effect";
import { spawn, spawnSync } from "node:child_process";
import {
  cpSync,
  createReadStream,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import path from "node:path";

import { STEPS } from "./steps.mjs";

const VERSION = "0.9.23";

const QUIET = ["--no-telemetry", "--no-supply-chain"];
const env = { ...process.env, REACT_DOCTOR_NO_TELEMETRY: "1" };

const EXACT_FILE_PATTERN =
  /^(?!\/)(?!\.\/)(?!.*\.\.)[^*?[\]{}()!\\]+\.[a-z0-9]+$/i;

// Reviewed false positives for react-doctor 0.9.23. Each entry matches one rule
// in one exact file (never a pattern or folder) up to its expected occurrence
// count, with evidence and a draft upstream issue awaiting owner review.
export const REVIEWED_IGNORES = [];

const here = (file) => path.join(import.meta.dirname, file);

const out = here("out/react-doctor");

const ignoreKey = (rule, filePath) => `${rule}\0${filePath}`;

export function validateReviewedIgnore(entry) {
  if (
    !Predicate.isString(entry?.rule) ||
    entry.rule.length === 0 ||
    /[\s*?[\]{}]/.test(entry.rule)
  )
    throw new Error(`Invalid reviewed ignore rule: ${String(entry?.rule)}`);

  if (
    !Predicate.isString(entry.filePath) ||
    !EXACT_FILE_PATTERN.test(entry.filePath)
  )
    throw new Error(
      `Reviewed ignore must name one exact file, not a pattern or folder: ${String(entry.filePath)}`,
    );

  if (!Number.isInteger(entry.occurrences) || entry.occurrences < 1)
    throw new Error(
      `Reviewed ignore occurrences must be a positive integer for ${entry.rule} in ${entry.filePath}`,
    );

  for (const field of [
    "message",
    "reason",
    "ruleChecks",
    "summary",
    "symbol",
  ]) {
    if (!Predicate.isString(entry[field]) || entry[field].trim().length === 0)
      throw new Error(
        `Reviewed ignore missing ${field} for ${entry.rule} in ${entry.filePath}`,
      );
  }

  if (
    !Array.isArray(entry.references) ||
    entry.references.length === 0 ||
    entry.references.some(
      (reference) =>
        !Predicate.isString(reference) || !reference.startsWith("https://"),
    )
  )
    throw new Error(
      `Reviewed ignore must cite https:// documentation or source links for ${entry.rule} in ${entry.filePath}`,
    );

  if (
    !Predicate.isString(entry.upstreamIssue?.title) ||
    entry.upstreamIssue.title.trim().length === 0 ||
    !Predicate.isString(entry.upstreamIssue?.body) ||
    entry.upstreamIssue.body.trim().length === 0
  )
    throw new Error(
      `Reviewed ignore must include a draft upstream issue for ${entry.rule} in ${entry.filePath}`,
    );
}

export function applyReviewedIgnores(findings, ignores = REVIEWED_IGNORES) {
  const byExactTarget = new Map();
  const matchedByEntry = new Map();

  for (const entry of ignores) {
    validateReviewedIgnore(entry);
    const key = ignoreKey(entry.rule, entry.filePath);

    if (byExactTarget.has(key))
      throw new Error(
        `Duplicate reviewed ignore for ${entry.rule} in ${entry.filePath}`,
      );

    byExactTarget.set(key, entry);
    matchedByEntry.set(entry, []);
  }

  const remaining = [];

  for (const finding of findings) {
    const entry = byExactTarget.get(ignoreKey(finding.rule, finding.filePath));
    const bucket = entry ? matchedByEntry.get(entry) : undefined;

    if (
      entry &&
      bucket &&
      finding.message === entry.message &&
      bucket.length < entry.occurrences
    )
      bucket.push(finding);
    else remaining.push(finding);
  }

  const ignored = [];
  const stale = [];

  for (const entry of ignores) {
    const matched = matchedByEntry.get(entry) ?? [];

    if (matched.length > 0) ignored.push({ entry, findings: matched });

    if (matched.length !== entry.occurrences)
      stale.push({
        entry,
        expected: entry.occurrences,
        matched: matched.length,
      });
  }

  const ignoredDiagnosticCount = ignored.reduce(
    (sum, item) => sum + item.findings.length,
    0,
  );

  return { ignored, ignoredDiagnosticCount, remaining, stale };
}

function formatIgnoredLine({ entry, findings }) {
  const lines = findings.map((finding) => finding.line).join(",");

  const qualifier =
    findings.length > 1
      ? `${entry.symbol}, ${findings.length} sites`
      : entry.symbol;

  return `  ${entry.rule}  ${entry.filePath}:${lines} (${qualifier})  ${entry.summary}`;
}

function copyProject(project) {
  const root = here("..");

  for (const name of [
    "e2e",
    "package.json",
    "playwright.config.ts",
    "src",
    "tools",
    "tsconfig.json",
    "tsconfig.node.json",
    "tsconfig.javascript.json",
    "vite.config.ts",
  ])
    cpSync(path.join(root, name), path.join(project, name), {
      recursive: true,
    });

  mkdirSync(path.join(project, "perf"));

  for (const name of readdirSync(here("."))) {
    if (folders.CODE.test(name))
      cpSync(here(name), path.join(project, "perf", name));
  }

  symlinkSync(
    path.join(root, "node_modules"),
    path.join(project, "node_modules"),
    "dir",
  );
  const source = path.join(project, "src");

  for (const dir of folders.listComponentFolders(source)) {
    for (const layer of ["render", "placeholder", "error"]) {
      const file = folders.findLayer(dir, layer);

      if (!file) continue;

      const transformed = transformComponentIdentity(
        readFileSync(file, "utf8"),
        file,
        folders.componentPath(source, dir),
        layer,
      );

      if (transformed) writeFileSync(file, transformed.code);
    }
  }
}

async function main() {
  mkdirSync(out, { recursive: true });

  const [
    mode = "static",
    label = "report",
    from = "0",
    to = String(STEPS.length - 1),
  ] = process.argv.slice(2);

  if (mode === "static") {
    const report = path.join(out, "static-report.json");
    rmSync(report, { force: true });

    const project = mkdtempSync(path.join(tmpdir(), "react-doctor-source-"));
    let scan;

    try {
      copyProject(project);
      scan = spawnSync(
        "npx",
        [
          "--yes",
          `react-doctor@${VERSION}`,
          ...QUIET,
          "-y",
          "--blocking",
          "warning",
          "--json",
          "--json-out",
          report,
          "--output-dir",
          out,
        ],
        { cwd: project, env, stdio: "ignore" },
      );
    } finally {
      rmSync(project, { force: true, recursive: true });
    }

    if (scan.error) throw scan.error;

    if (!existsSync(report))
      throw new Error("react-doctor did not write its static report.");

    const parsed = JSON.parse(readFileSync(report, "utf8"));

    if (
      parsed.ok !== true ||
      parsed.error !== null ||
      parsed.reactDetected !== true ||
      !Array.isArray(parsed.diagnostics)
    )
      throw new Error(
        `react-doctor static scan did not complete cleanly: ${String(parsed.error ?? "incomplete report")}`,
      );

    if (scan.status !== 0 && scan.status !== 1)
      throw new Error(
        `react-doctor exited unexpectedly with status ${String(scan.status)}`,
      );

    const { ignored, remaining, stale } = applyReviewedIgnores(
      parsed.diagnostics,
    );

    const byRule = new Map();

    for (const finding of remaining)
      byRule.set(finding.rule, (byRule.get(finding.rule) ?? 0) + 1);

    const ignoredNote =
      ignored.length > 0 ? `, ${ignored.length} ignored (reviewed)` : "";

    console.log(
      `react-doctor ${VERSION}: ${remaining.length} findings${ignoredNote}`,
    );

    for (const [rule, count] of [...byRule].sort((a, b) => b[1] - a[1]))
      console.log(`${String(count).padStart(5)}  ${rule}`);

    if (ignored.length > 0) {
      console.log("\nignored (reviewed):");

      for (const item of ignored) console.log(formatIgnoredLine(item));
    }

    if (stale.length > 0) {
      console.log("\nstale reviewed ignores (review and remove):");

      for (const item of stale)
        console.log(
          `  ${item.entry.rule}  ${item.entry.filePath} (expected ${item.expected}, matched ${item.matched})`,
        );
    }

    console.log(`\nthe whole report: ${report}`);
    process.exit(remaining.length === 0 && stale.length === 0 ? 0 : 1);
  }

  const DIST = here("dist");

  if (!existsSync(path.join(DIST, "index.html")))
    throw new Error(
      "No perf build: run `npm run perf`, or `npx vite build --config perf/vite.config.ts`",
    );

  const TYPES = {
    ".css": "text/css",
    ".html": "text/html",
    ".js": "text/javascript",
    ".json": "application/json",
    ".mjs": "text/javascript",
    ".png": "image/png",
    ".svg": "image/svg+xml",
    ".woff2": "font/woff2",
  };

  const port = Number(process.env.PORT ?? 5191);

  const server = createServer((request, response) => {
    const url = new URL(request.url ?? "/", "http://localhost");
    let file = path.join(DIST, decodeURIComponent(url.pathname));

    if (
      !file.startsWith(DIST) ||
      !existsSync(file) ||
      statSync(file).isDirectory()
    )
      file = path.join(DIST, "index.html");
    response.writeHead(200, {
      "content-type": TYPES[path.extname(file)] ?? "application/octet-stream",
    });
    createReadStream(file).pipe(response);
  });

  await new Promise((resolve) => {
    server.listen(port, resolve);
  });

  const base = `http://localhost:${port}`;
  const cdp = `http://127.0.0.1:${process.env.CDP ?? 9334}`;

  const wait = (ms) =>
    new Promise((resolve) => {
      setTimeout(resolve, ms);
    });

  const browser = spawn(
    process.env.CHROMIUM ?? chromium.executablePath(),
    [
      `--remote-debugging-port=${new URL(cdp).port}`,
      `--user-data-dir=${mkdtempSync(path.join(tmpdir(), "doctor-"))}`,
      "--no-first-run",
    ],
    { stdio: "ignore" },
  );

  for (let tries = 0; ; tries++) {
    try {
      await fetch(`${cdp}/json/version`);
      break;
    } catch {
      if (tries > 50)
        throw new Error("Chromium did not open its debugging port");
      await wait(200);
    }
  }

  let said = "";

  const doctor = spawn(
    "python3",
    [
      "-I",
      "-c",
      "import pty, sys; pty.spawn(sys.argv[1:])",
      "npx",
      "--yes",
      `react-doctor@${VERSION}`,
      "scan",
      `${base}/report`,
      "--cdp",
      cdp,
      "--format",
      "json",
      "--trace-out",
      `${out}/${label}.trace.json.gz`,
    ],
    { env, stdio: ["pipe", "pipe", "pipe"] },
  );

  doctor.stdout.on("data", (chunk) => (said += chunk));

  doctor.stderr.on("data", (chunk) => (said += chunk));

  const stop = () => {
    writeFileSync(`${out}/${label}.out.txt`, said);
    doctor.kill();
    browser.kill();
    server.close();
  };

  process.on("exit", stop);

  setTimeout(() => {
    console.log(
      `gave up after 6 minutes; react-doctor said:\n${said.slice(-2000)}`,
    );
    process.exit(2);
  }, 360_000).unref();

  const driver = await chromium.connectOverCDP(cdp);
  let page;

  for (let tries = 0; !page; tries++) {
    page = driver
      .contexts()
      .flatMap((context) => context.pages())
      .find((candidate) => candidate.url().startsWith(base));

    if (tries > 300) throw new Error(`react-doctor opened no page:\n${said}`);

    if (!page) await wait(200);
  }

  // In front, or the tab is throttled and the framework's idle signal never comes.
  await page.bringToFront();

  await page.waitForFunction(() => window.__framework !== undefined, null, {
    timeout: 30_000,
  });

  await page.evaluate(() => window.__framework.idle());

  const steps = STEPS.slice(Number(from), Number(to) + 1);
  const misses = [];
  const stamps = [];

  const waitForStep = async (step) => {
    const deadline = Date.now() + 10_000;

    while (Date.now() < deadline) {
      if (await step.check(page).catch(() => false)) return true;
      await page.waitForTimeout(16);
    }

    return false;
  };

  for (const step of steps) {
    stamps.push({
      name: step.name,
      start: await page.evaluate(() => performance.now()),
    });
    await step.act(page, base);
    await page.evaluate(() => window.__framework.idle());

    if (await waitForStep(step))
      await page.evaluate(() => window.__framework.idle());
    else misses.push(step.name);
  }

  writeFileSync(`${out}/${label}.steps.json`, JSON.stringify(stamps, null, 1));

  await wait(500);

  doctor.stdin.write("\r");

  // It prints its report, then keeps its spinner going: stop once the report is whole.
  while (!/"warnings"[\s\S]*\n\}/.test(said)) await wait(500);

  await wait(1000);

  await driver.close().catch(() => undefined);

  // A terminal's lines end with a carriage return too.
  const printed = said.replaceAll("\r", "");

  const report = JSON.parse(
    printed.slice(printed.indexOf("{\n"), printed.lastIndexOf("\n}") + 2),
  );

  writeFileSync(`${out}/${label}.json`, JSON.stringify(report, null, 1));

  const { summary } = report;

  const stepAt = (time) =>
    stamps.findLast((stamp) => stamp.start <= time)?.name ??
    "(the page opening)";

  console.log(
    `${steps.length} steps (${steps[0].name} to ${steps.at(-1).name}), misses: ${misses.join(", ") || "none"}`,
  );

  console.log(
    `interactions ${summary.interactionCount}, the slowest ${summary.worstInteractionDurationMs} ms; long frames ${summary.longAnimationFrameCount}, the longest ${Math.round(summary.worstFrameDurationMs)} ms; layout shift ${summary.cumulativeLayoutShift}; LCP ${Math.round(summary.largestContentfulPaintMs)} ms`,
  );

  for (const frame of [...report.longAnimationFrames].sort(
    (a, b) => b.durationMs - a.durationMs,
  ))
    console.log(
      `${String(Math.round(frame.durationMs)).padStart(5)} ms  ${stepAt(frame.startTime)}: forced style and layout ${frame.scripts.reduce((sum, script) => sum + script.forcedStyleAndLayoutDurationMs, 0).toFixed(0)} ms`,
    );

  console.log(
    `the report: ${out}/${label}.json; the trace: ${out}/${label}.trace.json.gz`,
  );

  process.exit(0);
}

if (import.meta.main) await main();
