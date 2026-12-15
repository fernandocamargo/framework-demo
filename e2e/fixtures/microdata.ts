import {
  checkMicrodata,
  vocabulary,
} from "@everything-dies/death-by-a-thousand-cuts/microdata";
import { expect } from "@playwright/test";
import type { Page } from "@playwright/test";

export const check = async (page: Page) => {
  expect(await page.evaluate(checkMicrodata, vocabulary), page.url()).toEqual(
    [],
  );
};
