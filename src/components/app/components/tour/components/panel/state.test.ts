import type { NavigateOptions, To } from "react-router";
import { createActor, waitFor } from "xstate";

import type { Settings } from "@/store/slices/lab/types";
import type { Session } from "framework";
import { build, intlOf, make, messagesOf } from "framework/testing";

import messages from "./i18n";
import describe, { context, STEPS } from "./state";
import type { Appearance, SignIn } from "./types";

export const apply = (payload: Partial<Settings>) => ({
  payload,
  type: "lab/settings/change",
});

export const create = (
  before: Appearance = { locale: "en-US", skin: "default" },
) => {
  const navigate =
    vi.fn<(target: number | To, options?: NavigateOptions) => void>();

  const change = vi.fn<typeof apply>(apply);
  const close = vi.fn<() => void>();
  const setLocale = vi.fn<Session["settings"]["i18n"]["locale"]["set"]>();
  const setSkin = vi.fn<Session["settings"]["style"]["skin"]["set"]>();

  const signIn = vi
    .fn<(messages: SignIn, signal?: AbortSignal) => Promise<void>>()
    .mockResolvedValue(undefined);

  const serve = vi.fn<() => Promise<void>>().mockResolvedValue(undefined);
  const states = () => make(describe, { async: { serve, signIn } });

  const props = {
    change,
    className: "",
    close,
    i18n: messagesOf(
      { default: messages },
      "en-US",
      undefined,
      "components/app/components/tour/components/panel",
    ),
    intl: intlOf(),
    locale: before.locale,
    navigate,
    setLocale,
    setSkin,
    skin: before.skin,
  };

  const actor = createActor(
    build({ context, id: "tour", services: {}, states, version: "test" }, props)
      .machine,
    { input: props },
  );

  return { actor, change, close, navigate, serve, setLocale, setSkin, signIn };
};

export const start = (before?: Appearance) => {
  const created = create(before);
  created.actor.start();

  return created;
};

export const next = (actor: ReturnType<typeof start>["actor"]) =>
  actor.send({ type: "next" });

export async function verifyWalk() {
  const { actor, change, close, navigate, serve, setLocale, setSkin, signIn } =
    start();

  try {
    actor.send({ type: "back" });
    expect(actor.getSnapshot().hasTag("address")).toBe(true);
    // The launcher navigates to the first address; the panel does not navigate while it mounts.
    expect(navigate).not.toHaveBeenCalled();

    for (const step of STEPS.slice(1)) {
      next(actor);
      expect(actor.getSnapshot().hasTag(step)).toBe(true);
    }

    await vi.waitFor(() => expect(serve).toHaveBeenCalledOnce());
    const options = { flushSync: true, preventScrollReset: true };
    expect(navigate.mock.calls).toEqual([
      ["/products/4?sort=price:desc", options],
      ["/report", options],
      ["/products?sort=price:desc&page=2", options],
      ["/products?sort=price:desc&page=3", options],
      ["/products?sort=price:desc", options],
      ["/report", options],
    ]);
    expect(change.mock.calls).toEqual([
      [{ failureRate: 0, force: 0, latency: 0, offline: false }],
      [{ failureRate: 0, force: 0, latency: 0, offline: false }],
      [{ failureRate: 0, force: 0, latency: 1500, offline: false }],
      [{ failureRate: 0, force: 500, latency: 0, offline: false }],
      [{ failureRate: 0, force: 0, latency: 0, offline: false }],
    ]);
    expect(change.mock.invocationCallOrder[2]).toBeLessThan(
      navigate.mock.invocationCallOrder[2] ?? 0,
    );
    expect(signIn).toHaveBeenCalledWith(
      { cookiesBlocked: messages.cookiesBlocked, refused: messages.refused },
      expect.any(AbortSignal),
    );
    expect(setSkin.mock.calls).toEqual([["atelier"], ["monolith"]]);
    expect(setLocale).toHaveBeenCalledWith("pt-BR");
    setLocale.mockClear();
    setSkin.mockClear();
    next(actor);
    expect(close).toHaveBeenCalledOnce();
    expect(change).toHaveBeenLastCalledWith({
      failureRate: 0,
      force: 0,
      latency: 0,
      offline: false,
    });
    expect(navigate).toHaveBeenLastCalledWith("/products", {
      flushSync: true,
      preventScrollReset: true,
    });
    expect(setSkin).toHaveBeenCalledWith("default");
    expect(setLocale).toHaveBeenLastCalledWith("en-US");
    expect(actor.getSnapshot().context).toHaveProperty("before", null);
  } finally {
    actor.stop();
  }
}

export function verifyBack() {
  const { actor, change, navigate, setLocale, setSkin } = start();

  try {
    STEPS.slice(1).forEach(next.bind(undefined, actor));
    setLocale.mockClear();
    setSkin.mockClear();
    change.mockClear();
    navigate.mockClear();

    for (const step of STEPS.slice(0, -1).reverse()) {
      actor.send({ type: "back" });
      expect(actor.getSnapshot().hasTag(step)).toBe(true);
    }

    expect(setLocale).toHaveBeenCalledExactlyOnceWith("en-US");
    expect(setSkin.mock.calls).toEqual([
      ["monolith"],
      ["atelier"],
      ["default"],
    ]);
    expect(change.mock.calls).toEqual([
      [{ failureRate: 0, force: 0, latency: 0, offline: false }],
      [{ failureRate: 0, force: 500, latency: 0, offline: false }],
      [{ failureRate: 0, force: 0, latency: 1500, offline: false }],
      [{ failureRate: 0, force: 0, latency: 0, offline: false }],
      [{ failureRate: 0, force: 0, latency: 0, offline: false }],
    ]);
    expect(navigate.mock.calls).toEqual([
      ["/report", { flushSync: true, preventScrollReset: true }],
      [
        "/products?sort=price:desc",
        { flushSync: true, preventScrollReset: true },
      ],
      [
        "/products?sort=price:desc",
        { flushSync: true, preventScrollReset: true },
      ],
      [
        "/products?sort=price:desc&page=3",
        { flushSync: true, preventScrollReset: true },
      ],
      [
        "/products?sort=price:desc&page=2",
        { flushSync: true, preventScrollReset: true },
      ],
      ["/report", { flushSync: true, preventScrollReset: true }],
      [
        "/products/4?sort=price:desc",
        { flushSync: true, preventScrollReset: true },
      ],
      [
        "/products?sort=price:desc",
        { flushSync: true, preventScrollReset: true },
      ],
    ]);
  } finally {
    actor.stop();
  }
}

export function verifyLeaving(step: (typeof STEPS)[number]) {
  const { actor, change, close, navigate, setLocale, setSkin } = start();

  try {
    STEPS.slice(1, STEPS.indexOf(step) + 1).forEach(
      next.bind(undefined, actor),
    );
    setLocale.mockClear();
    setSkin.mockClear();
    actor.send({ type: "leave" });
    expect(close).toHaveBeenCalledOnce();
    expect(change).toHaveBeenLastCalledWith({
      failureRate: 0,
      force: 0,
      latency: 0,
      offline: false,
    });
    expect(navigate).toHaveBeenLastCalledWith("/products", {
      flushSync: true,
      preventScrollReset: true,
    });
    expect(setLocale).toHaveBeenLastCalledWith("en-US");
    expect(setSkin).toHaveBeenCalledWith("default");
  } finally {
    actor.stop();
  }
}

export async function verifyErrorClearedOnExit(cause: Error | string) {
  const { actor, signIn } = start();
  signIn.mockRejectedValueOnce(cause);

  try {
    STEPS.slice(1, 6).forEach(next.bind(undefined, actor));
    await vi.waitFor(() =>
      expect(actor.getSnapshot().context).toHaveProperty(
        "error",
        "Invalid credentials",
      ),
    );
    expect(actor.getSnapshot().hasTag("person")).toBe(true);
    next(actor);
    expect(actor.getSnapshot().hasTag("flag")).toBe(true);
    expect(actor.getSnapshot().context).toHaveProperty("error", null);
  } finally {
    actor.stop();
  }
}

export async function verifyFailures(cause: Error | string) {
  const { actor, close, serve, setSkin, signIn } = start();
  signIn.mockRejectedValueOnce(cause).mockResolvedValueOnce(undefined);
  serve.mockRejectedValue(new Error("Unavailable"));

  try {
    STEPS.slice(1, 6).forEach(next.bind(undefined, actor));
    await vi.waitFor(() =>
      expect(actor.getSnapshot().context).toHaveProperty(
        "error",
        "Invalid credentials",
      ),
    );
    expect(actor.getSnapshot().hasTag("person")).toBe(true);
    actor.send({ type: "back" });
    expect(actor.getSnapshot().context).toHaveProperty("error", null);
    next(actor);
    await vi.waitFor(() => expect(signIn).toHaveBeenCalledTimes(2));
    expect(actor.getSnapshot().context).toHaveProperty("error", null);
    next(actor);
    await waitFor(actor, (snapshot) => snapshot.hasTag("skin"));
    expect(actor.getSnapshot().context).toHaveProperty("remote", true);
    next(actor);
    expect(actor.getSnapshot().hasTag("monolith")).toBe(true);
    expect(actor.getSnapshot().context).toHaveProperty("remote", false);
    actor.send({ type: "back" });
    expect(actor.getSnapshot().hasTag("skin")).toBe(true);
    setSkin.mockClear();
    actor.send({ type: "back" });
    expect(setSkin).toHaveBeenCalledWith("default");
    await waitFor(actor, (snapshot) => snapshot.hasTag("skin"));
    expect(actor.getSnapshot().context).toHaveProperty("remote", true);
    actor.send({ type: "leave" });
    expect(close).toHaveBeenCalledOnce();
  } finally {
    actor.stop();
  }
}

// React creates the actor while it renders the panel (`useActorRef`), and XState enters the first
// step then. A change outside the flow at that point restarted the pending navigation.
export function verifyCreation() {
  const { actor, change, close, navigate, setLocale, setSkin } = create();

  expect(actor.getSnapshot().hasTag("address")).toBe(true);
  expect(change).not.toHaveBeenCalled();
  expect(close).not.toHaveBeenCalled();
  expect(navigate).not.toHaveBeenCalled();
  expect(setLocale).not.toHaveBeenCalled();
  expect(setSkin).not.toHaveBeenCalled();
}

test(
  "creating the tour's actor changes nothing outside the flow",
  verifyCreation,
);

test(
  "the tour performs every step and restores its starting appearance",
  verifyWalk,
);

test(
  "each Back event restores the previous step, including network settings, skin, and locale",
  verifyBack,
);

test.each(STEPS)(
  "leaving %s disables faults and restores the plain list",
  verifyLeaving,
);

test.each([new Error("Invalid credentials"), "Invalid credentials"])(
  "a refused sign-in clears its error when leaving the person step",
  verifyErrorClearedOnExit,
);

test.each([new Error("Invalid credentials"), "Invalid credentials"])(
  "refused sign-in supports reentry and unavailable flags clear remote notice on exit",
  verifyFailures,
);

export function verifyAppearance(before: Appearance) {
  const { actor, setLocale, setSkin } = start(before);

  try {
    expect(actor.getSnapshot().context).toHaveProperty("before", before);
    STEPS.slice(1).forEach(next.bind(undefined, actor));
    setLocale.mockClear();
    setSkin.mockClear();
    next(actor);
    expect(setLocale).toHaveBeenCalledExactlyOnceWith(before.locale);
    expect(setSkin).toHaveBeenCalledExactlyOnceWith(before.skin);
  } finally {
    actor.stop();
  }
}

test.each<Appearance>([
  { locale: "en-US", skin: "default" },
  { locale: "pt-BR", skin: "atelier" },
  { locale: "en-US", skin: "saas" },
])(
  "the tour restores appearance supplied by its layer props: %j",
  verifyAppearance,
);
