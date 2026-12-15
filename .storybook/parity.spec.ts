import folders, {
  findLayer,
  listComponentFolders,
  scanRoutes,
} from "@everything-dies/death-by-a-thousand-cuts/folders";
import { resolveStoriesOptions } from "@everything-dies/death-by-a-thousand-cuts/storybook";
import {
  describe,
  fails,
  hasError,
  isCanonical,
  address as locateAddress,
  matches,
  read,
  readRoots,
} from "@everything-dies/death-by-a-thousand-cuts/storybook/parity";
import type {
  Entry,
  Observation,
} from "@everything-dies/death-by-a-thousand-cuts/storybook/parity";
import { expect, test } from "@playwright/test";
import type { Page, TestInfo } from "@playwright/test";
import { readFileSync, writeFileSync } from "node:fs";

import options from "./stories.ts";

const { componentPath } = folders;

export const describeRoots = (root: string, folder: string) => [
  componentPath(root, folder),
  readRoots(findLayer(folder, "render")!),
];

export const check = async ({ page }: { page: Page }, context: TestInfo) => {
  const { root } = resolveStoriesOptions(options);

  const folders = listComponentFolders(root).map(
    componentPath.bind(undefined, root),
  );

  const outlines = Object.fromEntries(
    listComponentFolders(root).map(describeRoots.bind(undefined, root)),
  );

  const routes = scanRoutes(root);

  const addresses = [
    ...new Set(["/", ...routes.map(locateAddress.bind(undefined, routes))]),
  ];

  const index: { entries: Record<string, Entry> } = JSON.parse(
    readFileSync("storybook-static/index.json", "utf8"),
  );

  const entries = Object.values(index.entries).filter(isCanonical);
  const pages: Observation[] = [];
  const report: ReturnType<typeof describe>[] = [];

  for (const address of addresses)
    pages.push(
      await read(
        page,
        `http://127.0.0.1:5182${address}`,
        folders,
        folders,
        outlines,
      ),
    );

  for (const folder of folders) {
    const entry = entries.find(matches.bind(undefined, folder, folders));

    const story = entry
      ? await read(
          page,
          `http://127.0.0.1:6007/iframe.html?id=${encodeURIComponent(entry.id)}&viewMode=story`,
          [folder],
          folders,
          outlines,
        )
      : undefined;

    report.push(describe(folder, pages, story));
  }

  const file = context.outputPath("parity.json");
  writeFileSync(
    file,
    JSON.stringify({ browser: context.project.name, pages, report }, null, 2),
  );
  await context.attach("parity", {
    contentType: "application/json",
    path: file,
  });
  expect(pages.filter(hasError), "page errors").toEqual([]);
  expect(report.filter(fails), "style differences").toEqual([]);
};

test("each canonical story has its page's computed styles", check);
