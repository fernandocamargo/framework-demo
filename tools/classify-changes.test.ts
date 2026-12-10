import assert from "node:assert/strict";
import { test } from "node:test";

import { classifyFiles, parsePaths } from "./classify-changes.ts";

export const checkEmpty = () => {
  assert.equal(classifyFiles([]), "true");
};

export const checkSingleArticle = () => {
  assert.equal(classifyFiles(["public/explainer/index.html"]), "false");
};

export const checkMultipleArticles = () => {
  assert.equal(
    classifyFiles([
      "public/authorship/index.html",
      "public/authorship-tldr/index.html",
      "public/manifesto/index.html",
      "public/manifesto-tldr/index.html",
    ]),
    "false",
  );
};

export const checkPublicRoot = () => {
  assert.equal(classifyFiles(["public/favicon.ico"]), "true");
};

export const checkMixed = () => {
  assert.equal(
    classifyFiles(["public/manifesto/index.html", "src/main.tsx"]),
    "true",
  );
};

export const checkWorkflow = () => {
  assert.equal(
    classifyFiles(["public/explainer/index.html", ".github/workflows/ci.yml"]),
    "true",
  );
};

export const checkParsePaths = () => {
  assert.deepEqual(
    parsePaths(
      "public/explainer/index.html\n\n  public/manifesto/index.html \r\n",
    ),
    ["public/explainer/index.html", "public/manifesto/index.html"],
  );
};

void test("fails open on an empty file list", checkEmpty);

void test(
  "marks a single static article file as static-only",
  checkSingleArticle,
);

void test(
  "marks changes across static article folders as static-only",
  checkMultipleArticles,
);

void test("fails open for root files under public/", checkPublicRoot);

void test("fails open when article and app files both change", checkMixed);

void test("fails open when workflows change alongside articles", checkWorkflow);

void test(
  "parses trimmed non-empty paths from newline output",
  checkParsePaths,
);
