import { useBooleanFlagDetails } from "@openfeature/react-sdk";
import { OpenFeature } from "@openfeature/web-sdk";
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { memo, Profiler } from "react";
import type { ProfilerOnRenderCallback } from "react";
import {
  createMemoryRouter,
  Outlet,
  RouterProvider,
  useNavigate,
} from "react-router";
import type { NavigateFunction } from "react-router";

import { people } from "@/clients/dummyjson/auth";
import { ready } from "@/clients/flags";
import { serve } from "@/clients/flags/configuration";
import { FrameworkLayout } from "@/components/root";
import { FlagProvider, queries, useBooleanFlagValue } from "framework/testing";

export const commits = vi.fn<ProfilerOnRenderCallback>();

export const reply = async () => Response.json(people[2]);

export const RenderRow = () => {
  const stockCount = useBooleanFlagValue("stockCount", false);

  return (
    <Profiler id="row" onRender={commits}>
      <li>
        {Boolean(stockCount) && <button type="button">Add one to stock</button>}
      </li>
    </Profiler>
  );
};

export const StockRow = memo(RenderRow);

export const Details = () => {
  const { reason } = useBooleanFlagDetails("stockCount", false);

  return <output aria-label="Flag reason">{reason}</output>;
};

export const open = (navigate: NavigateFunction) => {
  void navigate("/details");
};

export const Parent = () => {
  const navigate = useNavigate();
  const onOpen = open.bind(undefined, navigate);

  return (
    <>
      <button onClick={onOpen} type="button">
        Open dialog
      </button>
      <ul aria-label="Products">
        <StockRow />
      </ul>
      <Details />
      <Outlet />
    </>
  );
};

export const show = async () => {
  await ready;
  await serve("stockCount", "admins");
  await OpenFeature.setContext({ role: "user", targetingKey: "3" });
  vi.stubGlobal("fetch", vi.fn().mockImplementation(reply));

  const router = createMemoryRouter([
    {
      children: [
        {
          children: [
            {
              children: [
                {
                  element: <dialog open>Product details</dialog>,
                  path: "details",
                },
              ],
              element: <Parent />,
              path: "/",
            },
          ],
          element: (
            <FlagProvider>
              <Outlet />
            </FlagProvider>
          ),
        },
      ],
      element: <FrameworkLayout />,
    },
  ]);

  render(<RouterProvider router={router} />);
  await screen.findByRole("list", { name: "Products" });
  await waitFor(() => expect(queries.isFetching()).toBe(0));
  await act(async () => undefined);
  commits.mockClear();
};

export const reset = async () => {
  cleanup();
  queries.clear();
  vi.unstubAllGlobals();
  await serve("stockCount", "admins");
};

afterEach(reset);

test("a different way with the same flag value commits no stock row", async () => {
  await show();
  expect(screen.getByLabelText("Flag reason").textContent).toBe(
    "TARGETING_MATCH",
  );
  await act(async () => serve("stockCount", "nobody"));
  expect(screen.getByLabelText("Flag reason").textContent).toBe("STATIC");
  expect(commits).not.toHaveBeenCalled();
  expect(screen.queryByRole("button", { name: "Add one to stock" })).toBeNull();
  await act(async () => serve("stockCount", "everyone"));
  expect(commits).toHaveBeenCalled();
  expect(screen.getByRole("button", { name: "Add one to stock" })).toBeTruthy();
});

test("opening a dialog above the stock rows commits no row", async () => {
  await show();
  fireEvent.click(screen.getByRole("button", { name: "Open dialog" }));
  await screen.findByRole("dialog");
  await waitFor(() => expect(queries.isFetching()).toBe(0));
  expect(commits).not.toHaveBeenCalled();
});
