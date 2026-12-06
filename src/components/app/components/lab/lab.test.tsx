import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { store } from "framework-typescript-plugin/runtime/session.ts";
import { Profiler, Suspense } from "react";
import type { ProfilerOnRenderCallback } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { MemoryRouter } from "react-router";

import { people } from "@/clients/dummyjson/auth";
import Lab from "@/components/app/components/lab";
// Compile the panel fixture before the timed interaction test.
import "@/components/app/components/lab/components/panel";
import load from "@/components/app/components/lab/helpers/panel";
import { createHttp } from "@/helpers/http";
import { isProfile } from "@/services/auth/helpers/profile";
import "@/services/lab/helpers/activity";
import { read } from "@/store/slices/lab/helpers/session";
import initialize from "@/store/slices/lab/settings";
import {
  Clients,
  queries,
  QueryClientProvider,
  Session,
} from "framework/testing";

export const reset = () => {
  cleanup();
  queries.clear();
  store.dispatch({
    payload: initialize(),
    type: "lab/settings/set",
  });
  store.dispatch({ payload: [], type: "lab/entries/set" });
};

export const reply = async () => Response.json(people[0]);

beforeEach(reset);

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
