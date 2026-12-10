import { Schema } from "effect";
import { readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

export const IMAGE_PATTERN =
  /mcr\.microsoft\.com\/playwright:v(\d+\.\d+\.\d+)-/g;

export const PackageManifest = Schema.Struct({
  devDependencies: Schema.Struct({
    "@playwright/test": Schema.String,
  }),
});

export const isWorkflowFile = (file: string) =>
  file.endsWith(".yml") || file.endsWith(".yaml");

export const readMatchVersion = (match: RegExpExecArray): string =>
  match[1] ?? "";

export const extractImageVersions = (content: string): string[] =>
  Array.from(content.matchAll(IMAGE_PATTERN), readMatchVersion);

export const readPlaywrightVersion = (
  packageJsonPath = resolve("package.json"),
): string => {
  const manifest = Schema.decodeUnknownSync(PackageManifest)(
    JSON.parse(readFileSync(packageJsonPath, "utf8")),
  );

  return manifest.devDependencies["@playwright/test"].replace(/^[\^~]/, "");
};

export const isMismatch = (expected: string, actual: string) =>
  actual !== expected;

export const formatMismatch = (
  file: string,
  expected: string,
  actual: string,
) => `${file}: expected playwright v${expected}, found v${actual}`;

export const inspectWorkflow = (
  workflowsDir: string,
  expectedVersion: string,
  file: string,
) => {
  const content = readFileSync(join(workflowsDir, file), "utf8");
  const versions = extractImageVersions(content);

  const mismatches = versions
    .filter(isMismatch.bind(undefined, expectedVersion))
    .map(formatMismatch.bind(undefined, file, expectedVersion));

  return { count: versions.length, mismatches };
};

export const sumCounts = (total: number, result: { count: number }) =>
  total + result.count;

export const readMismatches = (result: { mismatches: string[] }) =>
  result.mismatches;

export const verifyWorkflows = (
  packageJsonPath = resolve("package.json"),
  workflowsDir = resolve(".github/workflows"),
): string[] => {
  const expectedVersion = readPlaywrightVersion(packageJsonPath);
  const files = readdirSync(workflowsDir).filter(isWorkflowFile).sort();

  const results = files.map(
    inspectWorkflow.bind(undefined, workflowsDir, expectedVersion),
  );

  const totalTags = results.reduce(sumCounts, 0);

  if (totalTags === 0)
    return ["No mcr.microsoft.com/playwright image tags found in workflows."];

  return results.flatMap(readMismatches);
};

export const main = () => {
  const errors = verifyWorkflows();

  if (errors.length === 0) return;

  for (const error of errors) process.stderr.write(`${error}\n`);
  process.exitCode = 1;
};

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href
)
  main();
