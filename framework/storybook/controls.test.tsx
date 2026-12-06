import { composeStory } from "@storybook/react-vite";
import type { Decorator } from "@storybook/react-vite";
import { fireEvent, render, screen } from "@testing-library/react";
import { Link, Outlet, useLocation, useParams } from "react-router";

import mocks from "@/components/app/routes/stock/components/figure/mocks";
import Figure from "@/components/app/routes/stock/components/figure/render";

import { loadWithParameters, Render, WithRoutes } from "./router.tsx";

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

export const ReadParameters = () => (
  <output>{useParams().id ?? "missing parameter"}</output>
);

export const loadParameters = async () => ({ Component: ReadParameters });

test("concrete story paths retain their original route parameters", () => {
  const view = render(
    <WithRoutes
      initialEntries={["/products/1"]}
      routes={[
        { element: <Render pattern="/products/:id" />, path: "/products/1" },
      ]}
    >
      <ReadParameters />
    </WithRoutes>,
  );

  expect(screen.getByText("1")).toBeDefined();
  view.unmount();
});

test.each(["/products/1", "/products/1/edit"])(
  "lazy outlets keep the product parameter at %s",
  async (address) => {
    const load = loadWithParameters.bind(
      undefined,
      "/products/:id",
      loadParameters,
    );

    const view = render(
      <WithRoutes
        initialEntries={[address]}
        routes={[
          {
            children: [
              { index: true, lazy: load },
              { lazy: load, path: "edit" },
            ],
            element: <Render pattern="/products/:id" />,
            hydrateFallbackElement: <p>Loading</p>,
            path: "/products/1",
          },
        ]}
      >
        <Outlet />
      </WithRoutes>,
    );

    expect(await screen.findByText("1")).toBeDefined();
    view.unmount();
  },
);
