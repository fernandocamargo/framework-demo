import { InMemoryProvider, OpenFeature } from "@openfeature/web-sdk";
import { QueryClientProvider, useSuspenseQuery } from "@tanstack/react-query";
import { cleanup, render, waitFor } from "@testing-library/react";
import { Suspense } from "react";
import { createMemoryRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import { expect, test, vi } from "vitest";
import { createActor, waitFor as waitForActor } from "xstate";

import { Catch } from "#framework/runtime/boundary.tsx";
import { callbacks, failures, report, toasts } from "#framework/runtime/errors";
import type { Failure, Info } from "#framework/runtime/errors";
import { connect } from "#framework/runtime/platform";
import { queries, read } from "#framework/runtime/queries";
import { useFailure } from "#framework/runtime/route";
import { store } from "#framework/runtime/session";
import { subscribe } from "#framework/runtime/snapshot";
import { connect as connectFlags } from "#framework/runtime/snapshot-flags";
import { build, inspect, useStatechart } from "#framework/runtime/statechart";

export const receive = vi.fn<(event: Failure) => void>();

export const ignore = () => undefined;

export const fail = () => Promise.reject(new Error("Read refused"));

export const explode = () => {
  throw new Error("Render refused");
};

export const Failing = explode;

export const Reading = () => {
  const { data } = useSuspenseQuery(
    read(["framework", "read", "components/reading"], fail),
  );

  return <p>{data}</p>;
};

export const RouteFailure = () => {
  useFailure("components/routing");

  return <p>Route refused</p>;
};

export const isFailed = ({ status }: { status: string }) => status === "error";

export const describe = () => ({ working: { invoke: { src: fail } } });

export const verify = async (
  surface: Failure["detail"]["surface"],
  handled: boolean,
  trigger: () => Promise<void> | void,
) => {
  receive.mockClear();
  const disconnect = connect();
  failures.addEventListener("failure", receive);

  try {
    await trigger();
    await waitFor(expectOnce);
    expect(receive.mock.calls[0]?.[0].detail).toMatchObject({
      handled,
      surface,
    });
  } finally {
    cleanup();
    disconnect();
    failures.removeEventListener("failure", receive);
    queries.clear();
    toasts.clear();
  }
};

export const expectOnce = () => expect(receive).toHaveBeenCalledTimes(1);

export const renderFailure = async () => {
  const shown = render(
    <Catch folder="components/rendering" fallback={<p>Recovered</p>}>
      <Failing />
    </Catch>,
    { onCaughtError: callbacks.onCaughtError },
  );

  await shown.findByText("Recovered");
  expect(receive.mock.calls[0]?.[0].detail).toMatchObject({
    componentStack: expect.stringContaining("explode"),
    folder: "components/rendering",
  });
};

export const readFailure = async () => {
  const shown = render(
    <QueryClientProvider client={queries}>
      <Catch folder="components/error-layer" fallback={<p>Read unavailable</p>}>
        <Suspense fallback={null}>
          <Reading />
        </Suspense>
      </Catch>
    </QueryClientProvider>,
    { onCaughtError: callbacks.onCaughtError },
  );

  await shown.findByText("Read unavailable");
  expect(receive.mock.calls[0]?.[0].detail.folder).toBe("components/reading");
};

export const writeFailure = async () => {
  const mutation = queries
    .getMutationCache()
    .build(queries, { mutationFn: fail });

  await expect(mutation.execute(undefined)).rejects.toThrow("Read refused");
};

export const routeFailure = async () => {
  const router = createMemoryRouter([
    {
      errorElement: <RouteFailure />,
      id: "components/routing",
      loader: fail,
      path: "/",
    },
  ]);

  const unsubscribe = subscribe(router, ignore);
  const shown = render(<RouterProvider router={router} />);

  try {
    await shown.findByText("Route refused");
    expect(receive.mock.calls[0]?.[0].detail.folder).toBe("components/routing");
  } finally {
    unsubscribe();
    router.dispose();
  }
};

export const handlerFailure = () => {
  const event = new ErrorEvent("error", {
    cancelable: true,
    error: new Error("Handler refused"),
  });

  window.dispatchEvent(event);
  expect(event.defaultPrevented).toBe(false);
  expect(toasts.visibleToasts).toHaveLength(0);
};

export const promiseFailure = () => {
  const error = new Error("Promise refused");

  const event = Object.assign(
    new Event("unhandledrejection", { cancelable: true }),
    { reason: error },
  );

  window.dispatchEvent(event);
  callbacks.onUncaughtError(error);
  expect(event.defaultPrevented).toBe(false);
};

export const resourceFailure = () => {
  const image = new Image();
  image.src = "/missing.png";
  document.body.append(image);

  try {
    const event = new Event("error", { cancelable: true });
    image.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(false);
  } finally {
    image.remove();
  }
};

export const chartFailure = async () => {
  const { machine } = build(
    {
      id: "components/charting",
      services: {},
      states: describe,
      version: "test",
    },
    {},
  );

  const actor = createActor(machine, {
    input: {},
    inspect: inspect.bind(undefined, "components/charting", undefined),
  });

  actor.subscribe({ error: ignore });
  actor.start();

  try {
    await waitForActor(actor, isFailed).catch(ignore);
    await waitFor(expectOnce);
    expect(await receive.mock.calls[0]?.[0].detail.snapshot()).toMatchObject({
      chart: { status: "error" },
    });
  } finally {
    actor.stop();
  }
};

export async function verifyRenderFailure() {
  await verify("render", true, renderFailure);
  expect(receive).toHaveBeenCalledTimes(1);
}

test(
  "render reaches one observer with the React stack and folder",
  verifyRenderFailure,
);

export async function verifyReadFailure() {
  await verify("read", true, readFailure);
  expect(receive).toHaveBeenCalledTimes(1);
}

test("read reaches one observer through the error layer", verifyReadFailure);

export async function verifyWriteFailure() {
  await verify("write", true, writeFailure);
  expect(receive).toHaveBeenCalledTimes(1);
}

test(
  "write reaches one observer through the mutation cache",
  verifyWriteFailure,
);

export async function verifyRouteFailure() {
  await verify("route", true, routeFailure);
  expect(receive).toHaveBeenCalledTimes(1);
}

test("route keeps React Router's error flow", verifyRouteFailure);

export async function verifyHandlerFailure() {
  await verify("handler", false, handlerFailure);
  expect(receive).toHaveBeenCalledTimes(1);
}

test("handler preserves the platform's error flow", verifyHandlerFailure);

export async function verifyPromiseFailure() {
  await verify("promise", false, promiseFailure);
  expect(receive).toHaveBeenCalledTimes(1);
}

test(
  "promise preserves the platform's rejection flow and error identity",
  verifyPromiseFailure,
);

export async function verifyResourceFailure() {
  await verify("resource", false, resourceFailure);
  expect(receive).toHaveBeenCalledTimes(1);
}

test(
  "resource uses the capture phase without cancelling the event",
  verifyResourceFailure,
);

export async function verifyChartFailure() {
  await verify("chart", true, chartFailure);
  expect(receive).toHaveBeenCalledTimes(1);
}

test(
  "chart reports an actor failure that has no transition",
  verifyChartFailure,
);

export async function verifySnapshot() {
  await OpenFeature.setProviderAndWait(
    new InMemoryProvider({
      stockCount: {
        defaultVariant: "on",
        disabled: false,
        variants: { on: true },
      },
    }),
  );
  await OpenFeature.setContext({
    accessToken: "secret-context",
    role: "admin",
  });
  queries.setQueryData(["snapshot-read", { token: "secret-key" }], "cached");

  const mutation = queries
    .getMutationCache()
    .build(queries, { mutationFn: fail, mutationKey: ["snapshot-write"] });

  await expect(mutation.execute(undefined)).rejects.toThrow("Read refused");
  const router = createMemoryRouter([{ element: <p>Ready</p>, path: "*" }]);
  const disconnect = connect();
  const unsubscribe = subscribe(router, ignore);
  const readSession = vi.spyOn(store, "getState");
  const readQueries = vi.spyOn(queries.getQueryCache(), "getAll");
  const readFlags = vi.spyOn(OpenFeature, "getContext");
  receive.mockClear();
  failures.addEventListener("failure", receive);

  const disconnectFlags = connectFlags();

  try {
    report(new Error("Snapshot"));
    expect(readSession).not.toHaveBeenCalled();
    expect(readQueries).not.toHaveBeenCalled();
    expect(readFlags).not.toHaveBeenCalled();
    await router.navigate("/later?token=secret-address");
    const snapshot = await receive.mock.calls[0]?.[0].detail.snapshot();
    expect(snapshot).toMatchObject({
      flags: { context: { role: "admin" }, values: { stockCount: true } },
      reads: [{ error: null, key: ["snapshot-read", {}], status: "success" }],
      router: {
        location: { pathname: "/later" },
        navigation: { state: "idle" },
      },
      session: expect.any(Object),
      writes: [
        {
          error: { message: "Read refused" },
          key: ["snapshot-write"],
          status: "error",
        },
      ],
    });
    expect(JSON.stringify(snapshot)).not.toContain("secret-");
    expect(snapshot).not.toHaveProperty("chart");
  } finally {
    failures.removeEventListener("failure", receive);
    readSession.mockRestore();
    readQueries.mockRestore();
    readFlags.mockRestore();
    disconnectFlags();
    unsubscribe();
    disconnect();
    router.dispose();
    queries.clear();
    toasts.clear();
    await OpenFeature.setContext({});
  }
}

test(
  "snapshot reads every library lazily at call time and excludes tokens",
  verifySnapshot,
);

export const Charting = () => {
  useStatechart(
    {
      id: "components/charting",
      services: {},
      states: describe,
      version: "test",
    },
    {},
  );

  return <p>Working</p>;
};

export const renderChartFailure = async () => {
  const shown = render(
    <Catch folder="components/charting" fallback={<p>Chart unavailable</p>}>
      <Charting />
    </Catch>,
    { onCaughtError: callbacks.onCaughtError },
  );

  await shown.findByText("Chart unavailable");
  expect(await receive.mock.calls[0]?.[0].detail.snapshot()).toMatchObject({
    chart: { status: "error" },
  });
};

export async function verifyRenderChartFailure() {
  await verify("chart", true, renderChartFailure);
  expect(receive).toHaveBeenCalledTimes(1);
}

test(
  "a failed chart keeps the folder's error layer and reports only once",
  verifyRenderChartFailure,
);

export const unguardedRouteFailure = async () => {
  const router = createMemoryRouter([
    { id: "components/unguarded", loader: fail, path: "/" },
  ]);

  const unsubscribe = subscribe(router, ignore);
  const shown = render(<RouterProvider router={router} />);

  try {
    await shown.findByText("Unexpected Application Error!");
    expect(receive.mock.calls[0]?.[0].detail.folder).toBe(
      "components/unguarded",
    );
  } finally {
    unsubscribe();
    router.dispose();
  }
};

export async function verifyUnguardedRouteFailure() {
  await verify("route", true, unguardedRouteFailure);
  expect(receive).toHaveBeenCalledTimes(1);
}

test(
  "a route without an error element keeps React Router's default fallback",
  verifyUnguardedRouteFailure,
);

export const abort = (error: Error) => {
  throw error;
};

export const Initializing = ({ error }: { error: Error }) => {
  useStatechart(
    {
      context: abort.bind(undefined, error),
      id: "components/initializing",
      services: {},
      states: describe,
      version: "test",
    },
    {},
  );

  return <p>Initializing</p>;
};

export const initialize = async () => {
  const error = new Error("Initial chart failure");

  const router = createMemoryRouter([
    {
      element: (
        <Catch
          folder="components/initializing"
          fallback={<p>Initial chart unavailable</p>}
        >
          <Initializing error={error} />
        </Catch>
      ),
      path: "/",
    },
  ]);

  const shown = render(<RouterProvider router={router} />, {
    onCaughtError: catchInitialization,
  });

  try {
    await shown.findByText("Initial chart unavailable");
    expect(await receive.mock.calls[0]?.[0].detail.snapshot()).toMatchObject({
      chart: { status: "error" },
      router: { location: { pathname: "/" } },
    });
  } finally {
    router.dispose();
  }
};

export async function verifyInitialization() {
  await verify("chart", true, initialize);
  expect(receive).toHaveBeenCalledTimes(1);
}

test(
  "an initial actor failure reports its persisted snapshot and router before subscription",
  verifyInitialization,
);

export const catchInitialization = (cause: unknown, info: Info) => {
  expect(receive).not.toHaveBeenCalled();
  callbacks.onCaughtError(cause, info);
};
