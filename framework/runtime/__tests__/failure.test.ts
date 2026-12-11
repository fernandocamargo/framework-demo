import {
  QueryClientProvider,
  queryOptions,
  useQueryErrorResetBoundary,
  useSuspenseQuery,
} from "@tanstack/react-query";
import { cleanup, fireEvent, render } from "@testing-library/react";
import { Script } from "node:vm";
import {
  createElement,
  Fragment,
  lazy,
  Suspense,
  use,
  useState,
  useSyncExternalStore,
} from "react";
import type { ComponentType, PropsWithChildren } from "react";
import { ErrorBoundary } from "react-error-boundary";
import type { FallbackProps } from "react-error-boundary";
import { createMemoryRouter, Outlet, RouterProvider } from "react-router";
import ts from "typescript";

import { provide } from "#framework/plugin/providers.ts";
import { describe, includeFailure } from "#framework/plugin/routes.ts";
import type { Planned } from "#framework/plugin/routes.ts";
import {
  ignore as ignoreActivity,
  subscribe as subscribeActivity,
} from "#framework/runtime/activity";
import { Catch } from "#framework/runtime/boundary.tsx";
import { Clients } from "#framework/runtime/clients";
import { markFailure, PART, partOf } from "#framework/runtime/errors";
import { Failure } from "#framework/runtime/failure";
import { provide as provideLoader } from "#framework/runtime/loader";
import { queries } from "#framework/runtime/queries";
import {
  matchRoute,
  registerPreload,
  useFailure,
} from "#framework/runtime/route";
import { ignore, subscribe } from "#framework/runtime/snapshot";

export const load = vi.fn<() => Promise<string>>();

export const refuse = () => Promise.reject(new Error("Unavailable"));

export const recover = () => Promise.resolve("Recovered");

export function Read() {
  const { data } = useSuspenseQuery(
    queryOptions({
      queryFn: load,
      queryKey: ["failure-test"],
      retry: false,
    }),
  );

  return createElement("p", null, data);
}

export const pass = ({ children }: PropsWithChildren) => children;

export type Provided = {
  FrameworkProviders?: ComponentType<PropsWithChildren>;
  loadFrameworkFailure1?: () => Promise<ComponentType>;
};

export const requireProvider = (source: string) => {
  switch (source) {
    case "/framework/runtime/activity-hook.ts":
    case "/framework/runtime/activity.ts":
      return { ignore: ignoreActivity, subscribe: subscribeActivity };
    case "/framework/runtime/boundary.tsx":
      return { Catch };
    case "/framework/runtime/clients.ts":
      return { Clients };
    case "/framework/runtime/environment.ts":
      return { Environment: pass };
    case "/framework/runtime/failure.ts":
      return { Failure };
    case "/framework/runtime/loader.ts":
      return { provide: provideLoader };
    case "/framework/runtime/queries.ts":
      return { queries };
    case "/framework/runtime/route.ts":
      return { matchRoute, registerPreload, useFailure };
    case "/framework/runtime/session.ts":
      return { Session: pass };
    case "/framework/runtime/snapshot.ts":
      return { ignore, subscribe };
    case "@tanstack/react-query":
      return { QueryClientProvider, useQueryErrorResetBoundary };
    case "react":
      return {
        createElement,
        lazy,
        Suspense,
        use,
        useState,
        useSyncExternalStore,
      };
    case "react-error-boundary":
      return { ErrorBoundary };
    case "react-router":
      return {};
    case "react-router/dom":
      return {};
    default:
      throw new Error(`Unexpected provider import: ${source}`);
  }
};

export const compile = (): ComponentType<PropsWithChildren> => {
  const code = provide("/framework/runtime/index.ts", "export default Read;\n");

  const { outputText } = ts.transpileModule(code, {
    compilerOptions: { module: ts.ModuleKind.CommonJS },
  });

  const provided: Provided = {};

  new Script(
    outputText.replaceAll("import.meta.env.BASE_URL", '"/"'),
  ).runInNewContext({
    exports: provided,
    Read,
    require: requireProvider,
  });

  const { FrameworkProviders } = provided;

  if (!FrameworkProviders) throw new Error("Missing generated providers");

  return FrameworkProviders;
};

export const clean = () => {
  cleanup();
  queries.clear();
  load.mockReset();
};

afterEach(clean);

export async function verifyReset() {
  verifyParts();

  load.mockImplementationOnce(refuse).mockImplementation(recover);
  const Providers = compile();
  const shown = render(createElement(Providers, null, createElement(Read)));
  const button = await shown.findByRole("button", { name: "Try again" });

  expect(shown.getByRole("alert").textContent).toContain(
    "Something went wrong.",
  );
  expect(load).toHaveBeenCalledTimes(1);
  fireEvent.click(button);
  expect(await shown.findByText("Recovered")).toBeDefined();
  expect(load).toHaveBeenCalledTimes(2);
  expect(shown.queryByRole("alert")).toBeNull();
  await verifyNested();
}

test(
  "the last error layer offers Try again and resets the boundary and failed queries",
  verifyReset,
);

export const verifyParts = () => {
  const failure = new Error("Read failed");

  expect(markFailure.bind(undefined, "read", failure)).toThrow(failure);
  expect(partOf(failure)).toBe("read");
  expect(partOf(new Error("Render failed"))).toBeUndefined();
  expect(partOf("read")).toBeUndefined();

  for (const part of ["render", "skin", "style", "unknown"]) {
    expect(
      partOf(Object.assign(new Error("Unmarked"), { [PART]: part })),
    ).toBeUndefined();
  }

  const frozen = Object.freeze(new Error("Frozen"));
  expect(markFailure.bind(undefined, "read", frozen)).toThrow(frozen);
  expect(partOf(frozen)).toBeUndefined();
};

export const parentRoute: Planned = {
  access: [],
  error: null,
  flags: false,
  index: 0,
  reads: [],
  render: "/parent/render.tsx",
  route: {
    folder: "components/parent",
    name: "parent",
    owner: "components/app",
  },
  search: false,
  split: true,
};

export const childRoute: Planned = {
  access: [],
  error: "/child/error.tsx",
  flags: false,
  index: 1,
  reads: [],
  render: "/child/render.tsx",
  route: {
    folder: "components/parent/routes/:id",
    name: ":id",
    owner: "components/parent",
  },
  search: false,
  split: true,
};

export const LocalFailure = ({ resetErrorBoundary }: FallbackProps) =>
  createElement("button", { onClick: resetErrorBoundary }, "Retry local route");

export const readParent = () =>
  Promise.resolve({
    "framework:route-error:components/parent/routes/:id": LocalFailure,
  });

export const loadParent = vi.fn<typeof readParent>(readParent);

export const parentQuery = queryOptions({
  queryFn: loadParent,
  queryKey: ["framework:route", parentRoute.route.folder],
});

export const compileNested = async (): Promise<ComponentType> => {
  const { outputText } = ts.transpileModule(
    [
      ...describe([parentRoute, childRoute]),
      ...includeFailure([parentRoute, childRoute], childRoute),
      "export { loadFrameworkFailure1 };",
    ].join("\n"),
    {
      compilerOptions: { module: ts.ModuleKind.CommonJS },
    },
  );

  const provided: Provided = {};

  new Script(outputText).runInNewContext({
    createFrameworkElement: createElement,
    exports: provided,
    frameworkRoute0: parentQuery,
    queries,
    useFrameworkFailure: useFailure,
  });

  const { loadFrameworkFailure1 } = provided;

  if (!loadFrameworkFailure1) throw new Error("Missing nested route boundary");

  return loadFrameworkFailure1();
};

export const Recovered = () => createElement("p", null, "Recovered");

export const readModule = () => Promise.resolve({ default: Recovered });

export const loadModule = vi.fn<typeof readModule>();

export const moduleQuery = queryOptions({
  queryFn: loadModule,
  queryKey: ["framework:route", childRoute.route.folder],
  retry: false,
});

export const selectComponent = ({
  default: Component,
}: Awaited<ReturnType<typeof readModule>>) => Component;

export const importChild = () =>
  queries.fetchQuery(moduleQuery).then(selectComponent);

export const Pending = () => null;

export const verifyNested = async () => {
  clean();
  loadParent.mockClear();
  loadModule.mockReset();
  loadModule
    .mockRejectedValueOnce(new Error("Module unavailable"))
    .mockImplementation(readModule);
  await queries.fetchQuery(parentQuery);

  const Providers = compile();

  const router = createMemoryRouter([
    {
      children: [
        {
          HydrateFallback: Pending,
          index: true,
          lazy: { Component: importChild, ErrorBoundary: compileNested },
        },
      ],
      element: createElement(
        Fragment,
        null,
        createElement("p", null, "Parent page"),
        createElement(Outlet),
      ),
      path: "/",
    },
  ]);

  const shown = render(
    createElement(Providers, null, createElement(RouterProvider, { router })),
  );

  try {
    const button = await shown.findByRole("button", {
      name: "Retry local route",
    });

    const parent = shown.getByText("Parent page");
    expect(shown.queryByRole("alert")).toBeNull();
    expect(loadModule).toHaveBeenCalledTimes(1);
    fireEvent.click(button);
    expect(await shown.findByText("Recovered")).toBeDefined();
    expect(shown.getByText("Parent page")).toBe(parent);
    expect(loadModule).toHaveBeenCalledTimes(2);
    expect(loadParent).toHaveBeenCalledTimes(1);
  } finally {
    shown.unmount();
    router.dispose();
  }
};
