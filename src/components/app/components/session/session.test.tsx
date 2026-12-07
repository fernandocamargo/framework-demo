import { OpenFeatureProvider } from "@openfeature/react-sdk";
import { OpenFeature } from "@openfeature/web-sdk";
import { matchQuery } from "@tanstack/react-query";
import type { QueryCacheNotifyEvent } from "@tanstack/react-query";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { act, Suspense } from "react";
import { MemoryRouter } from "react-router";

import { people } from "@/clients/dummyjson/auth";
import { ready } from "@/clients/flags";
import Account from "@/components/app/components/session";
import { createHttp } from "@/helpers/http";
import type { Wire } from "@/helpers/http/types";
import { leave } from "@/services/auth/helpers/session";
import { toasts } from "framework";
import {
  Clients,
  Interim,
  queries,
  QueryClientProvider,
  Session,
} from "framework/testing";

export const respond = async () => Response.json(people[0]);

export const isProfileRequest = ([url]: Parameters<Wire>) =>
  new URL(url).pathname === "/auth/me";

export const show = (wire: Wire, interim = false) =>
  render(
    <OpenFeatureProvider>
      <Session>
        <Clients
          value={{
            dummyjson: createHttp({
              backoff: 0,
              baseUrl: "https://session.test",
              wire,
            }),
          }}
        >
          <QueryClientProvider client={queries}>
            <MemoryRouter>
              <Suspense fallback={null}>
                <Interim value={interim}>
                  <Account popoverId="account" />
                </Interim>
              </Suspense>
            </MemoryRouter>
          </QueryClientProvider>
        </Clients>
      </Session>
    </OpenFeatureProvider>,
  );

export const inspect = () => {
  const panel = document.getElementById("account");

  if (!panel) throw new Error("Missing account panel.");

  return within(panel);
};

export const open = async () => {
  const region = await screen.findByRole("region", { name: "Account" });

  const trigger = region.querySelector<HTMLButtonElement>(
    "button[popovertarget]",
  );

  const panel = region.querySelector<HTMLElement>("[popover]");

  if (!trigger || !panel) throw new Error("Missing native account controls.");

  expect(trigger.getAttribute("popovertarget")).toBe(panel.id);
  fireEvent.click(trigger);

  // JSDOM has no popover activation. Browser scenarios exercise the native behavior.
  panel.removeAttribute("popover");
};

export const reset = () => {
  cleanup();
  queries.clear();
  toasts.clear();
  sessionStorage.clear();
};

beforeEach(reset);

afterEach(reset);

test("sign-in verifies the profile once and invalidation refreshes its context once", async () => {
  await ready;
  await leave();
  const wire = vi.fn<Wire>().mockImplementation(respond);

  show(wire);
  await open();

  const signIn = await inspect().findByRole("button", {
    name: "Sign in as Emily (admin)",
  });

  expect(OpenFeature.getContext()).toEqual({
    role: "guest",
    targetingKey: "guest",
  });
  expect(wire.mock.calls.filter(isProfileRequest)).toHaveLength(0);
  fireEvent.click(signIn);
  const signOut = await inspect().findByRole("button", { name: "Sign out" });

  await waitFor(() => expect(signOut.hasAttribute("data-pending")).toBe(false));
  await waitFor(() => expect(queries.isFetching()).toBe(0));
  expect(OpenFeature.getContext()).toEqual({
    role: "admin",
    targetingKey: "1",
  });
  expect(wire.mock.calls.filter(isProfileRequest)).toHaveLength(2);
  fireEvent.click(signOut);
  await inspect().findByRole("button", { name: "Sign in as Emily (admin)" });
  expect(OpenFeature.getContext()).toEqual({
    role: "guest",
    targetingKey: "guest",
  });
  expect(wire.mock.calls.filter(isProfileRequest)).toHaveLength(2);
});

test("a restored session sets the context from its single profile read", async () => {
  await ready;
  await OpenFeature.setContext({ role: "guest", targetingKey: "guest" });
  const wire = vi.fn<Wire>().mockImplementation(respond);

  show(wire);
  await open();
  await inspect().findByRole("button", { name: "Sign out" });
  await waitFor(() => expect(queries.isFetching()).toBe(0));
  expect(OpenFeature.getContext()).toEqual({
    role: "admin",
    targetingKey: "1",
  });
  expect(wire.mock.calls.filter(isProfileRequest)).toHaveLength(1);
});

export const record = (
  answers: unknown[],
  { query }: QueryCacheNotifyEvent,
) => {
  if (
    matchQuery(
      {
        exact: true,
        queryKey: ["framework", "read", "components/app/components/session"],
      },
      query,
    )
  )
    answers.push(query.state.data);
};

export async function verifyRefusedFocus(label: string) {
  await ready;
  await leave();

  const request = Promise.withResolvers<Response>();

  const wire = vi.fn<Wire>().mockReturnValue(request.promise);

  show(wire);
  await open();

  const button = await inspect().findByRole("button", { name: label });

  const username = screen.getByLabelText<HTMLInputElement>("Username", {
    exact: true,
  });

  const password = screen.getByLabelText<HTMLInputElement>("Password", {
    exact: true,
  });

  const form = screen.getByRole("form", { name: "Sign in to your account" });

  const answers: unknown[] = [];

  const stop = queries
    .getQueryCache()
    .subscribe(record.bind(undefined, answers));

  try {
    fireEvent.change(username, { target: { value: "emilys" } });
    fireEvent.change(password, { target: { value: "refused-password" } });
    act(button.focus.bind(button));
    expect(document.activeElement).toBe(button);

    if (label === "Sign in") fireEvent.submit(form);
    else fireEvent.click(button);

    await waitFor(() =>
      expect(button.getAttribute("data-pending")).toBe("true"),
    );
    expect(document.activeElement).toBe(button);
    await waitFor(() => expect(wire).toHaveBeenCalledTimes(1));
    act(
      request.resolve.bind(
        undefined,
        Response.json({ message: "Refused." }, { status: 400 }),
      ),
    );
    await waitFor(() => expect(queries.isMutating()).toBe(0));
    await waitFor(() => expect(queries.isFetching()).toBe(0));
    await waitFor(() =>
      expect(
        inspect()
          .getByRole("button", { name: label })
          .hasAttribute("data-pending"),
      ).toBe(false),
    );
    expect(screen.getByRole("form", { name: "Sign in to your account" })).toBe(
      form,
    );
    expect(inspect().getByRole("button", { name: label })).toBe(button);
    expect(document.activeElement).toBe(button);
    expect(username.value).toBe("emilys");
    expect(password.value).toBe("refused-password");
    expect(answers).not.toContain(undefined);
    expect(
      inspect().getByRole("form").querySelector('[role="alert"]')?.textContent,
    ).toBe("Sign-in was refused. Try again.");
    expect(toasts.visibleToasts).toHaveLength(0);
  } finally {
    stop();
  }
}

test.each([
  "Sign in",
  "Sign in as Emily (admin)",
  "Sign in as Olivia (moderator)",
  "Sign in as Avery (user)",
])(
  "a refused %s preserves the mounted form and keyboard focus",
  verifyRefusedFocus,
);

export async function verifyInterim() {
  const wire = vi.fn<Wire>().mockImplementation(respond);
  const { container } = show(wire, true);
  await waitFor(() =>
    expect(container.querySelector("section[inert] form")).not.toBeNull(),
  );
  const section = container.querySelector("section");

  expect(section?.getAttribute("aria-busy")).toBe("true");
  expect(section?.getAttribute("aria-hidden")).toBe("true");
  expect(section?.hasAttribute("inert")).toBe(true);
  expect(container.querySelector('input[name="username"]')).not.toBeNull();
  expect(
    container.querySelector('input[name="password"][type="password"]'),
  ).not.toBeNull();
  expect(container.querySelectorAll("[popover] button")).toHaveLength(5);
  expect(container.querySelectorAll("button")).toHaveLength(6);
  expect(container.querySelector("[data-placeholder]")).toBeNull();
  expect(screen.queryByRole("button")).toBeNull();
  expect(wire).not.toHaveBeenCalled();
  expect(queries.getQueryCache().getAll().filter(isRead)).toHaveLength(0);
}

export const isRead = ({ queryKey }: { queryKey: readonly unknown[] }) =>
  queryKey[1] === "read";

test(
  "interim accounts use the real guest form without reading or caching a profile",
  verifyInterim,
);
