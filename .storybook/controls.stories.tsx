import { ready } from "@everything-dies/death-by-a-thousand-cuts/storybook/browser";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";

export const figure = Object.values(
  import.meta.glob<{ default: Meta; typical: StoryObj }>(
    "/.cache/framework/stories/components/app/routes/stock/components/figure.stories.tsx",
    { eager: true },
  ),
)[0];

if (!figure) throw new Error("The figure story is missing");

// Storybook's args, not the typical mock, reach the figure. A live Controls edit renders again with
// new args: controls.test.tsx covers it, because Vitest's browser mode has no manager to send one.
export const verify: NonNullable<StoryObj["play"]> = async ({
  canvasElement,
}) => {
  await ready({ canvasElement });
  const page = within(canvasElement);
  const stage = canvasElement.querySelector('[class~="components/root"]');

  await expect(stage).toHaveAttribute("data-mode", "dark");
  await expect(stage).toHaveStyle({ colorScheme: "dark" });
  await expect(await page.findByText("321")).toHaveAttribute("value", "321");
  await expect(page.queryByText("240")).not.toBeInTheDocument();
};

export default {
  ...figure.default,
  includeStories: ["Edit"],
  tags: ["!dev"],
  title: "Workshop checks/controls",
};

export const Edit = {
  ...figure.typical,
  args: { ...figure.typical.args, text: "321", value: 321 },
  globals: { mode: "dark", skin: "atelier" },
  name: "Args change the figure text and data value",
  play: verify,
  tags: ["!dev", "variant"],
};
