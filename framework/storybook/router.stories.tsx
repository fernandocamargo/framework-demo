import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitForElementToBeRemoved, within } from "storybook/test";

import { ready } from "./ready.ts";

export const editor = Object.values(
  import.meta.glob<{ default: Meta; productEditor: StoryObj }>(
    "/.cache/framework/stories/components/app/routes/products/routes/param-id/routes/edit.stories.tsx",
    { eager: true },
  ),
)[0];

if (!editor) throw new Error("The editor story is missing");

export const discard: NonNullable<StoryObj["play"]> = async ({
  canvasElement,
  userEvent,
}) => {
  await ready({ canvasElement });
  const page = within(canvasElement.ownerDocument.body);
  const title = await page.findByRole("textbox", { name: "Title" });
  await userEvent.type(title, " changed");
  await userEvent.click(page.getByRole("button", { name: "Cancel" }));
  await userEvent.click(
    await page.findByRole("button", { name: "Discard changes" }),
  );
  // The question closes as soon as the flow takes the event, and the navigation that the event
  // starts is pending from then on, so the wait for idle covers it however long it takes.
  await waitForElementToBeRemoved(
    page.queryByRole("alertdialog", { name: "Discard unsaved changes?" }),
  );
  await ready({ canvasElement });
  await expect(page.getByRole("heading", { name: "Products" })).toBeVisible();
  await expect(
    page.queryByRole("dialog", { name: "Edit product" }),
  ).not.toBeInTheDocument();
};

export default {
  ...editor.default,
  includeStories: ["Discard"],
  tags: ["!dev"],
  title: "Workshop checks/router",
};

export const Discard = {
  ...editor.productEditor,
  globals: { locale: "en-US" },
  name: "Discard returns to the catalogue",
  play: discard,
  tags: ["!dev", "variant"],
};
