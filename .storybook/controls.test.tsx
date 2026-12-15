import {
  Render,
  WithRoutes,
} from "@everything-dies/death-by-a-thousand-cuts/storybook/browser";
import { composeStory } from "@storybook/react-vite";
import type { Decorator } from "@storybook/react-vite";
import { fireEvent, render, screen } from "@testing-library/react";
import { Link, useLocation } from "react-router";

import mocks from "../src/components/app/routes/stock/components/figure/mocks.ts";
import Figure from "../src/components/app/routes/stock/components/figure/render.tsx";

export const Locate = () => <output>{useLocation().search}</output>;

export const provide: Decorator = (Story) => (
  <WithRoutes
    initialEntries={["/"]}
    routes={[{ element: <Render />, path: "/" }]}
  >
    <Story />
    <Link to="?page=2">Navigate</Link>
    <Locate />
  </WithRoutes>
);

export const FigureStory = composeStory(
  { args: mocks.typical },
  { component: Figure, decorators: [provide] },
);

test("native story args reach the figure without resetting navigation", async () => {
  const view = render(<FigureStory />);
  expect(screen.getByText("240").getAttribute("value")).toBe("240");
  fireEvent.click(screen.getByRole("link", { name: "Navigate" }));
  await screen.findByText("?page=2");
  view.rerender(<FigureStory text="321" value={321} />);
  expect(screen.getByText("321").getAttribute("value")).toBe("321");
  expect(screen.getByText("?page=2")).toBeDefined();
});
