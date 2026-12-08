import { QueryObserver } from "@tanstack/query-core";
import { load as loadAccess } from "framework-typescript-plugin/runtime/acl.ts";
import { read as readAccess } from "framework-typescript-plugin/runtime/loader.ts";
import { queries } from "framework-typescript-plugin/runtime/queries.ts";
import { store } from "framework-typescript-plugin/runtime/session.ts";
import { queryObjects } from "node:v8";

import { people } from "@/clients/dummyjson/auth";
import { createHttp, HttpError } from "@/helpers/http";
import type { Wire } from "@/helpers/http/types";
import type { Profile } from "@/services/auth/types";
import { read as readLab, restore } from "@/store/slices/lab/helpers/session";
import initialize from "@/store/slices/lab/settings";
import { make } from "framework/testing";

import { read } from "./helpers/permissions";
import { isProfile } from "./helpers/profile";
import { enter, isSignedOut, leave } from "./helpers/session";
import { expire, permissions, profile, revoke, signIn, signOut } from "./index";
import writes from "./writes";

export const person = people[0];

export const messages = {
  cookiesBlocked: "Cookies unavailable.",
  refused: "Sign-in refused.",
};

export const credentials = { password: "emilyspass", username: "emilys" };

export const connect = (wire: Wire) => ({
  clients: {
    dummyjson: createHttp({
      authenticate: true,
      backoff: 0,
      baseUrl: "https://example.test",
      wire,
    }),
  },
});

export const respond = async () => Response.json(person);

export const refuse = async () =>
  Response.json({ message: "Guest." }, { status: 401 });

export const fail = async () =>
  Response.json({ message: "Unavailable." }, { status: 503 });

export const clear = () => {
  sessionStorage.clear();
  store.dispatch({
    payload: initialize(),
    type: "lab/settings/set",
  });
  store.dispatch({ payload: [], type: "lab/entries/set" });
};

beforeEach(clear);

afterEach(clear);

export async function checkProfile() {
  expect(await make(profile, connect(respond))()).toEqual({
    firstName: "Emily",
    id: 1,
    image: person.image,
    lastName: "Johnson",
    role: "admin",
    username: "emilys",
  });
  expect(await make(profile, connect(refuse))()).toBeNull();
  await expect(make(profile, connect(fail))()).rejects.toThrow(HttpError);
  expect(isProfile({ ...person, role: "unknown" })).toBe(false);
  expect(isProfile({ ...person, image: 3 })).toBe(false);
}

export async function checkPermissions() {
  const select = make(permissions, {});
  expect(select(await make(profile, connect(respond))())).toEqual(
    read("admin"),
  );
  expect(select(await make(profile, connect(refuse))())).toEqual(read("guest"));
  expect(read("moderator").limits.priceChange).toBe(20);
  expect(read("user").grants.products).toEqual(["read"]);
  const snapshot = read("admin");
  snapshot.grants.products.length = 0;
  expect(read("admin").grants.products).toHaveLength(4);
}

export async function checkSignIn() {
  await leave();

  const wire = vi
    .fn<Wire>()
    .mockResolvedValueOnce(Response.json({}))
    .mockResolvedValueOnce(Response.json(person));

  await make(signIn, connect(wire))(credentials, messages);
  expect(isSignedOut()).toBe(false);
  expect(wire.mock.calls[0]?.[0]).toBe("https://example.test/auth/login");
  expect(wire.mock.calls[0]?.[1].body).toBe(
    JSON.stringify({ ...credentials, expiresInMins: 1 }),
  );
  expect(wire.mock.calls[1]?.[0]).toBe("https://example.test/auth/me");
}

export async function checkRefused() {
  const wire = vi
    .fn<Wire>()
    .mockResolvedValue(
      Response.json({ message: "Invalid credentials." }, { status: 400 }),
    );

  await expect(
    make(signIn, connect(wire))(credentials, messages),
  ).rejects.toThrow(messages.refused);
  expect(wire).toHaveBeenCalledOnce();

  const blocked = vi
    .fn<Wire>()
    .mockResolvedValueOnce(Response.json({}))
    .mockImplementation(refuse);

  await expect(
    make(signIn, connect(blocked))(credentials, messages),
  ).rejects.toThrow(messages.cookiesBlocked);
  expect(await make(profile, connect(blocked))()).toBeNull();

  await leave();

  const previous = vi
    .fn<Wire>()
    .mockResolvedValueOnce(Response.json({}))
    .mockResolvedValueOnce(Response.json(people[1]));

  await expect(
    make(signIn, connect(previous))(credentials, messages),
  ).rejects.toThrow(messages.cookiesBlocked);
  expect(isSignedOut()).toBe(true);
}

export async function checkSignOut() {
  enter();
  await make(signOut, {})();
  const wire = vi.fn<Wire>().mockImplementation(respond);
  expect(await make(profile, connect(wire))()).toBeNull();
  expect(wire).not.toHaveBeenCalled();
  expect(sessionStorage.getItem("dummyjson:guest")).toBe("true");
  expect(writes()).toEqual([
    {
      operation: signIn,
      reads: [{ operation: profile }],
    },
    {
      operation: signOut,
      reads: [{ operation: profile, reset: true }],
    },
    {
      operation: revoke,
      reads: [{ operation: profile, reset: true }],
    },
  ]);
}

test(
  "profile returns validated server fields or a guest and preserves other failures",
  checkProfile,
);

test("the final access observer aborts the shared profile request", async () => {
  const pending = Promise.withResolvers<Response>();
  const wire = vi.fn<Wire>().mockReturnValue(pending.promise);
  const controller = new AbortController();

  const readProfile = vi.fn<ReturnType<typeof profile>>(
    make(profile, connect(wire)),
  );

  const options = {
    queryFn: loadAccess.bind(undefined, readProfile),
    queryKey: ["auth", "access", "abort"],
    retry: false,
  };

  const observer = new QueryObserver(queries, options);
  const stop = observer.subscribe(() => {});

  const result = readAccess(options, controller.signal).catch(String);

  await vi.waitFor(() => expect(wire).toHaveBeenCalledOnce());
  expect(wire.mock.calls[0]?.[0]).toBe("https://example.test/auth/me");
  const signal = wire.mock.calls[0]?.[1].signal;
  expect(signal?.aborted).toBe(false);
  // Collect the temporary transport Request before the last observer leaves.
  queryObjects(AbortController);
  controller.abort();
  expect(await result).toContain("AbortError");
  expect(signal?.aborted).toBe(false);
  stop();
  expect(observer.getCurrentQuery().getObserversCount()).toBe(0);
  expect(readProfile.mock.calls[0]?.[0]?.aborted).toBe(true);
  expect(signal?.aborted).toBe(true);
  pending.resolve(Response.json(person));
  queries.clear();
});

test(
  "permissions derive independent role snapshots from profile",
  checkPermissions,
);

test(
  "sign-in verifies cookies before removing the guest preference",
  checkSignIn,
);

test(
  "refused credentials and blocked cookies give translated messages",
  checkRefused,
);

test(
  "sign-out retains only a guest preference and resets the shared profile read",
  checkSignOut,
);

export const provide = (readProfile: () => Promise<null | Profile>) => ({
  services: {
    auth: {
      expire: vi.fn<ReturnType<typeof expire>>(),
      permissions: vi.fn<ReturnType<typeof permissions>>(),
      profile: readProfile,
      revoke: vi.fn<ReturnType<typeof revoke>>(),
      signIn: vi.fn<ReturnType<typeof signIn>>(),
      signOut: vi.fn<ReturnType<typeof signOut>>(),
    },
  },
});

test("expiry marks only a verified cookie session and leaves a guest unchanged", async () => {
  await make(expire, provide(make(profile, connect(respond))))();
  expect(readLab().settings.expired).toBe(true);
  restore();
  await make(expire, provide(make(profile, connect(refuse))))();
  expect(readLab().settings.expired).toBe(false);
});

test("revocation uses the cookie logout endpoint and clears the local identity", async () => {
  const wire = vi.fn<Wire>().mockResolvedValue(Response.json({}));
  await make(revoke, connect(wire))();
  expect(wire.mock.calls[0]?.[0]).toBe("https://example.test/auth/logout");
  expect(wire.mock.calls[0]?.[1].credentials).toBe("include");
  expect(isSignedOut()).toBe(true);
  expect(readLab().settings.expired).toBe(false);
});

test("a late expiry check cannot change a session that signed out meanwhile", async () => {
  const readProfile = vi
    .fn<() => Promise<null | Profile>>()
    .mockImplementation(async () => {
      await leave();

      return person;
    });

  await make(expire, provide(readProfile))();
  expect(readLab().settings.expired).toBe(false);
});
