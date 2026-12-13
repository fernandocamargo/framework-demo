import { useSuspenseQuery } from "@tanstack/react-query";
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import {
  clearActivity,
  registerActivityListener,
} from "framework-typescript-plugin/runtime/activity-bus.ts";
import { Failure } from "framework-typescript-plugin/runtime/failure.ts";
import { read as readLoader } from "framework-typescript-plugin/runtime/loader.ts";
import { useFailure } from "framework-typescript-plugin/runtime/route.ts";
import { store } from "framework-typescript-plugin/runtime/session.ts";
import { Profiler, Suspense } from "react";
import type { ProfilerOnRenderCallback } from "react";
import { ErrorBoundary } from "react-error-boundary";
import {
  createMemoryRouter,
  MemoryRouter,
  Outlet,
  useLocation,
} from "react-router";
import type { LoaderFunctionArgs, RouterState } from "react-router";
import { RouterProvider } from "react-router/dom";

import { people } from "@/clients/dummyjson/auth";
import Lab from "@/components/app/components/lab";
// Compile the panel fixture before the timed interaction test.
import "@/components/app/components/lab/components/panel";
import load from "@/components/app/components/lab/helpers/panel";
import { createHttp } from "@/helpers/http";
import { isProfile } from "@/services/auth/helpers/profile";
import { observe } from "@/services/lab";
import { read } from "@/store/slices/lab/helpers/session";
import initialize from "@/store/slices/lab/settings";
import {
  Clients,
  queries,
  QueryClientProvider,
  Session,
} from "framework/testing";

export const stops = new Set<() => void>();

export const reset = () => {
  for (const stop of stops) stop();
  stops.clear();
  clearActivity();
  cleanup();
  queries.clear();
  store.dispatch({
    payload: initialize(),
    type: "lab/settings/set",
  });
  store.dispatch({ payload: [], type: "lab/entries/set" });
};

export const reply = async () => Response.json(people[0]);

beforeEach(() => {
  reset();
  stops.add(
    registerActivityListener("components/root", observe(), {
      live: false,
    }),
  );
});

afterEach(reset);

export const show = (onRender: ProfilerOnRenderCallback) => {
  const clients = {
    dummyjson: createHttp({
      baseUrl: "https://example.test",
      lab: true,
      wire: reply,
    }),
  };

  render(
    <div className="components/root">
      <Session>
        <Clients value={clients}>
          <QueryClientProvider client={queries}>
            <MemoryRouter>
              <ErrorBoundary fallback={<p>Lab failed.</p>}>
                <Suspense fallback={null}>
                  <Profiler onRender={onRender} id="lab">
                    <Lab />
                  </Profiler>
                </Suspense>
              </ErrorBoundary>
            </MemoryRouter>
          </QueryClientProvider>
        </Clients>
      </Session>
    </div>,
  );

  return clients.dummyjson;
};

test("requests do not render the closed lab launcher", async () => {
  const onRender = vi.fn<ProfilerOnRenderCallback>();
  const client = show(onRender);
  await screen.findByRole("button", { name: "Network lab" });
  onRender.mockClear();
  await act(async () => {
    await client.get("/auth/me", isProfile);
  });
  expect(read().entries).toHaveLength(2);
  expect(onRender).not.toHaveBeenCalled();
  await act(async () => {
    const queryKey = ["framework", "read", "closed-panel"];
    queries.setQueryData(queryKey, "answer");
    await queries.invalidateQueries({ queryKey });
    await queries
      .getMutationCache()
      .build(queries, {
        mutationFn: async () => "saved",
      })
      .execute(undefined);
  });
  expect(read().entries.map((entry) => entry.kind)).toEqual(
    expect.arrayContaining(["read", "stale", "write"]),
  );
  expect(onRender).not.toHaveBeenCalled();
});

test("the launcher counts faults in its settings node", async () => {
  show(vi.fn<ProfilerOnRenderCallback>());
  await screen.findByRole("button", { name: "Network lab" });
  await act(async () => {
    store.dispatch({ payload: { latency: 250 }, type: "lab/settings/change" });
  });
  expect(
    screen.getByRole("button", { name: "Network lab, 1 fault on" }),
  ).toBeDefined();
  await act(async () => {
    store.dispatch({
      payload: { expired: true, latency: 500, tokenMinutes: 5 },
      type: "lab/settings/change",
    });
    store.dispatch({
      payload: { expired: false },
      type: "lab/settings/change",
    });
  });
  expect(
    screen.getByRole("button", { name: "Network lab, 1 fault on" }),
  ).toBeDefined();
});

test("the lazy nonmodal panel retains its controls and updates the launcher badge", async () => {
  const client = show(vi.fn<ProfilerOnRenderCallback>());
  expect(screen.queryByRole("complementary")).toBeNull();
  const launcher = await screen.findByRole("button", { name: "Network lab" });

  await act(async () => {
    fireEvent.click(launcher);
    await load();
  });

  const slider = await screen.findByRole("slider", {
    name: "Latency",
  });

  await act(async () => {
    await client.get("/auth/me", isProfile);
  });
  expect(
    screen.getByRole("list", {
      name: "The API client's latest requests",
    }).textContent,
  ).toContain("GET /auth/me → 200");

  fireEvent.change(slider, { target: { value: "750" } });
  expect(read().settings.latency).toBe(750);

  const activeLauncher = await screen.findByRole("button", {
    name: "Network lab, 1 fault on",
  });

  expect(activeLauncher.querySelector("data")?.textContent).toBe("1");
  fireEvent.click(
    screen.getByRole("button", { name: "Close the network lab" }),
  );
  expect(screen.queryByRole("complementary")).toBeNull();
  fireEvent.click(
    screen.getByRole("button", {
      name: "Network lab, 1 fault on",
    }),
  );
  expect(await screen.findByRole("slider", { name: "Latency" })).toHaveProperty(
    "value",
    "750",
  );
});

export const request = vi.fn<() => Promise<string>>();

export const prepare = (search: string) => ({
  queryFn: request,
  queryKey: ["lab-recovery", search],
  retry: false,
  staleTime: Infinity,
});

export const Show = () => {
  const { search } = useLocation();
  const { data } = useSuspenseQuery(prepare(search));

  return (
    <ul aria-label="Products">
      <li>{data}</li>
    </ul>
  );
};

export const Fail = () => <Failure {...useFailure()} />;

export const hide = () => null;

export const fetch = ({ request: { signal, url } }: LoaderFunctionArgs) =>
  readLoader(prepare(new URL(url).search), signal);

export const finish = (resolve: () => void, state: RouterState) => {
  if (state.revalidation === "idle" && state.navigation.state === "idle")
    resolve();
};

export const retry = async (
  scenario: string,
  router: ReturnType<typeof createMemoryRouter>,
  completed: Promise<void>,
) => {
  fireEvent.click(screen.getByRole("button", { name: "Try again" }));

  if (scenario === "depart") await router.navigate("/other");
  await completed;
};

export const verifyRecovered = (
  router: ReturnType<typeof createMemoryRouter>,
) => {
  expect(request).toHaveBeenCalledTimes(3);
  expect(queries.getQueryState(prepare("?q=lamp").queryKey)?.status).toBe(
    "success",
  );
  expect(screen.getByRole("list", { name: "Products" }).textContent).toBe(
    "Lamp A",
  );
  expect(screen.queryByRole("alert")).toBeNull();
  expect(router.state.location).toMatchObject({
    hash: "#catalogue",
    pathname: "/products",
    search: "?q=lamp",
    state: { origin: "lab" },
  });
  expect(router.state.historyAction).toBe("REPLACE");
  expect(router.state.preventScrollReset).toBe(true);
};

export const verifyRefused = (
  router: ReturnType<typeof createMemoryRouter>,
) => {
  expect(request).toHaveBeenCalledTimes(3);
  expect(screen.getByRole("alert")).toBeDefined();
  expect(router.state.historyAction).toBe("PUSH");
};

export const verifyDeparted = (
  router: ReturnType<typeof createMemoryRouter>,
) => {
  expect(screen.getByText("Other page")).toBeDefined();
  expect(router.state.location.pathname).toBe("/other");
  expect(router.state.historyAction).toBe("PUSH");
};

export async function verifyRecovery(
  scenario: string,
  verify: typeof verifyRecovered,
) {
  request.mockReset().mockResolvedValue("Lamp A");
  const completed = Promise.withResolvers<void>();
  const pending = Promise.withResolvers<string>();

  const router = createMemoryRouter(
    [
      {
        children: [
          {
            element: <Show />,
            errorElement: <Fail />,
            HydrateFallback: hide,
            loader: fetch,
            path: "products",
          },
          { element: <p>Other page</p>, path: "other" },
        ],
        element: (
          <>
            <Suspense fallback={null}>
              <Lab />
            </Suspense>
            <Outlet />
          </>
        ),
      },
    ],
    { initialEntries: ["/products"] },
  );

  const shown = render(
    <Session>
      <QueryClientProvider client={queries}>
        <RouterProvider router={router} />
      </QueryClientProvider>
    </Session>,
  );

  try {
    await screen.findByRole("list", { name: "Products" });
    fireEvent.click(await screen.findByRole("button", { name: "Network lab" }));
    fireEvent.click(await screen.findByRole("radio", { name: /^500$/ }));
    fireEvent.click(
      screen.getByRole("button", { name: "Close the network lab" }),
    );
    request.mockRejectedValue(new Error("The server answered 500."));
    await act(
      router.navigate.bind(router, "/products?q=lamp#catalogue", {
        state: { origin: "lab" },
      }),
    );
    await screen.findByRole("button", { name: "Try again" });
    fireEvent.click(
      screen.getByRole("button", { name: "Network lab, 1 fault on" }),
    );
    fireEvent.click(await screen.findByRole("radio", { name: "As it should" }));
    fireEvent.click(
      screen.getByRole("button", { name: "Close the network lab" }),
    );
    expect(screen.queryByRole("complementary")).toBeNull();

    if (scenario === "recover") request.mockResolvedValue("Lamp A");

    if (scenario === "depart") request.mockReturnValue(pending.promise);

    const stop = router.subscribe(finish.bind(undefined, completed.resolve));

    try {
      await act(retry.bind(undefined, scenario, router, completed.promise));
      verify(router);
    } finally {
      stop();
    }
  } finally {
    pending.resolve("Lamp A");
    shown.unmount();
    router.dispose();
  }
}

test.each([
  ["recover", verifyRecovered],
  ["refuse", verifyRefused],
  ["depart", verifyDeparted],
] as const)(
  "closing the lab then retrying a fast read handles %s",
  verifyRecovery,
);
