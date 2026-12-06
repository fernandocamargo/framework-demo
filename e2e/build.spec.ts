import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";

export const checkFallback = () => {
  expect(readFileSync("dist/404.html")).toEqual(
    readFileSync("dist/index.html"),
  );
};

test("the build copies index.html as the Pages fallback", checkFallback);
