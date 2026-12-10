import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

export const STATIC_PREFIXES = [
  "public/authorship/",
  "public/authorship-tldr/",
  "public/explainer/",
  "public/manifesto/",
  "public/manifesto-tldr/",
] as const;

export const matchesPrefix = (file: string, prefix: string) =>
  file.startsWith(prefix);

export const isStaticArticle = (file: string) =>
  STATIC_PREFIXES.some(matchesPrefix.bind(undefined, file));

export const classifyFiles = (files: readonly string[]): "false" | "true" => {
  if (files.length === 0) return "true";

  return files.every(isStaticArticle) ? "false" : "true";
};

export const trimLine = (line: string) => line.trim();

export const parsePaths = (input: string): string[] =>
  input.split(/\r?\n/).map(trimLine).filter(Boolean);

export const main = () => {
  const paths = parsePaths(readFileSync(0, "utf8"));
  process.stdout.write(`app=${classifyFiles(paths)}\n`);
};

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href
)
  main();
