import { expect, test } from "@playwright/test";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";

const CSS_ASSET = /assets\/[^"'`]+\.css/gu;

export const isScript = (file: string) => file.endsWith(".js");

export const readMissingCss = (file: string) =>
  (readFileSync(path.join("dist/assets", file), "utf8").match(CSS_ASSET) ?? [])
    .filter(isMissingAsset)
    .map(formatMissing.bind(undefined, file));

export const isMissingAsset = (asset: string) =>
  !existsSync(path.join("dist", asset));

export const formatMissing = (file: string, asset: string) =>
  `${file} -> ${asset}`;

export const checkFallback = () => {
  expect(readFileSync("dist/404.html")).toEqual(
    readFileSync("dist/index.html"),
  );
};

export const checkPreloadedCss = () => {
  const missing = readdirSync("dist/assets")
    .filter(isScript)
    .flatMap(readMissingCss);

  expect(missing).toEqual([]);
};

test("the build copies index.html as the Pages fallback", checkFallback);

test("every stylesheet preloaded by a chunk exists in dist", checkPreloadedCss);
