import { ready } from "@everything-dies/death-by-a-thousand-cuts/storybook/browser";
import type { Meta, StoryObj } from "@storybook/react-vite";
import type { BoundFunctions, queries } from "@testing-library/dom";
import { expect, within } from "storybook/test";

export const editor = Object.values(
  import.meta.glob<{ default: Meta; productEditor: StoryObj }>(
    "/.cache/framework/stories/components/app/routes/products/routes/param-id/routes/edit.stories.tsx",
    { eager: true },
  ),
)[0];

if (!editor) throw new Error("The editor story is missing");

// The discard starts a navigation once the flow takes the event. Each round waits until the app is
// idle; a round that ends before the navigation starts is followed by another, so the catalogue's
// heading is looked for only when the app has settled, however long the navigation takes.
export const settle = async (
  canvasElement: HTMLElement,
  page: BoundFunctions<typeof queries>,
): Promise<HTMLElement> => {
  await ready({ canvasElement });

  return (
    page.queryByRole("heading", { name: "Products" }) ??
    settle(canvasElement, page)
  );
};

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
  await expect(await settle(canvasElement, page)).toBeVisible();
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
