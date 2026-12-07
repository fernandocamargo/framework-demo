import type { NavigateFunction, NavigateOptions, To } from "react-router";
import { createActor, waitFor } from "xstate";

import { products } from "@/clients/dummyjson/fixtures";
import { create, send } from "@/components/app/components/modal/helpers/intent";
import { read as permissions } from "@/services/auth/helpers/permissions";
import { isDetailed } from "@/services/products/helpers/validation";
import type { Detailed, Product } from "@/services/products/types";
import { build, intlOf, make, messagesOf } from "framework/testing";

import decide from "./acl";
import { confirm } from "./handlers";
import describe, { context } from "./state";

export const product = (): Detailed => {
  const first = products[0];

  if (!first) throw new Error("Missing product fixture.");

  return { ...first, images: [first.thumbnail] };
};

export const prepare = (navigate: NavigateFunction) => ({
  className: "",
  guest: false,
  i18n: messagesOf(
    { default: messages },
    "en-US",
    undefined,
    "components/app/routes/products/routes/:id/routes/delete",
  ),
  id: 1,
  intent: create(),
  intl: intlOf(),
  locale: "en-US",
  navigate,
  query: "?q=lamp&extra=keep",
});

export async function verifyConfirmation({
  guest,
  title,
}: {
  guest: boolean;
  title: string;
}) {
  const accepted = { ...product(), title };
  expect(isDetailed(accepted)).toBe(true);

  const pending = new Promise<Product>(() => {});

  const read = vi
    .fn<(id: number, signal?: AbortSignal) => Promise<Detailed>>()
    .mockResolvedValue(accepted);

  const remove = vi
    .fn<(id: number) => Promise<Product>>()
    .mockReturnValue(pending);

  const navigate =
    vi.fn<(destination: number | To, options?: NavigateOptions) => void>();

  const props = { ...prepare(navigate), guest };

  const states = () => make(describe, { async: { read, remove } });

  const actor = createActor(
    build(
      { context, id: "delete-confirm", services: {}, states, version: "test" },
      props,
    ).machine,
    { input: props },
  ).start();

  try {
    await waitFor(actor, (snapshot) => snapshot.hasTag("confirming"));

    if (guest) actor.send({ guest: true, type: "confirm" });

    expect(actor.getSnapshot().context).toMatchObject({ needsSignIn: guest });
    expect(actor.getSnapshot().hasTag("confirming")).toBe(true);
    expect(remove).not.toHaveBeenCalled();

    actor.send({ guest: false, type: "confirm" });
    expect(remove).toHaveBeenCalledExactlyOnceWith(1, expect.any(AbortSignal));
    expect(actor.getSnapshot().hasTag("removing")).toBe(true);
    expect(actor.getSnapshot().context).toMatchObject({ title });
    actor.send({ guest: false, type: "confirm" });
    expect(remove).toHaveBeenCalledOnce();
    expect(read).toHaveBeenCalledOnce();
    expect(read).toHaveBeenCalledWith(
      expect.anything(),
      expect.any(AbortSignal),
    );
    expect(actor.getSnapshot().hasTag("removing")).toBe(true);
    expect(navigate).not.toHaveBeenCalled();
  } finally {
    actor.stop();
  }
}

test.each([
  { guest: false, title: "Lamp A" },
  { guest: false, title: "" },
  { guest: true, title: "" },
])(
  "accepted title '$title' permits one deletion after guest=$guest",
  verifyConfirmation,
);

export async function verifyRemoval() {
  const navigate =
    vi.fn<(destination: number | To, options?: NavigateOptions) => void>();

  const accepted = { ...product(), title: "" };

  const remove = vi
    .fn<(id: number) => Promise<Product>>()
    .mockRejectedValueOnce(new Error("Delete refused."))
    .mockResolvedValueOnce(accepted);

  const read = vi
    .fn<(id: number) => Promise<Detailed>>()
    .mockRejectedValueOnce(new Error("Read refused."))
    .mockResolvedValueOnce(accepted);

  const states = () => make(describe, { async: { read, remove } });

  const props = prepare(navigate);

  const actor = createActor(
    build(
      { context, id: "delete-product", services: {}, states, version: "test" },
      props,
    ).machine,
    { input: props },
  ).start();

  try {
    await waitFor(actor, (snapshot) => snapshot.hasTag("unavailable"));
    expect(actor.getSnapshot().hasTag("failed")).toBe(false);
    expect(remove).not.toHaveBeenCalled();
    actor.send({ guest: false, type: "confirm" });
    await waitFor(actor, (snapshot) => snapshot.hasTag("confirming"));
    expect(actor.getSnapshot().context).toMatchObject({ title: "" });
    actor.send({ guest: true, type: "confirm" });
    expect(actor.getSnapshot().context).toMatchObject({ needsSignIn: true });
    expect(remove).not.toHaveBeenCalled();
    actor.send({ guest: false, type: "confirm" });
    expect(send(props.intent)).toBe(false);
    expect(actor.getSnapshot().hasTag("removing")).toBe(true);
    expect(navigate).not.toHaveBeenCalled();
    await waitFor(actor, (snapshot) => snapshot.hasTag("failed"));
    expect(actor.getSnapshot().context).toMatchObject({
      error: "Delete refused.",
      title: "",
    });
    expect(actor.getSnapshot().hasTag("unavailable")).toBe(false);
    expect(read).toHaveBeenCalledTimes(2);
    expect(remove).toHaveBeenCalledOnce();
    expect(navigate).not.toHaveBeenCalled();
    actor.send({ guest: false, type: "confirm" });
    await waitFor(actor, (snapshot) => snapshot.hasTag("removed"));
    expect(read).toHaveBeenCalledTimes(2);
    expect(remove).toHaveBeenCalledTimes(2);
    expect(remove).toHaveBeenLastCalledWith(1, expect.any(AbortSignal));
    expect(navigate).toHaveBeenCalledExactlyOnceWith(
      { pathname: "/products", search: "?q=lamp&extra=keep" },
      { flushSync: true, preventScrollReset: true, viewTransition: true },
    );
  } finally {
    actor.stop();
  }
}

export function verifyAccess() {
  for (const role of ["guest", "admin", "moderator", "user"] as const) {
    const acl = permissions(role);
    expect(make(decide, { acl, flags: { deletions: true } })).toBe(
      role === "guest" || role === "admin",
    );
    expect(make(decide, { acl, flags: { deletions: false } })).toBe(false);
  }

  const send =
    vi.fn<
      (event: { guest: boolean; type: "confirm" } | { type: "cancel" }) => void
    >();

  make(confirm, { acl: { allowed: false }, guest: false, state: { send } })();
  expect(send).not.toHaveBeenCalled();
  make(confirm, { acl: { allowed: true }, guest: true, state: { send } })();
  expect(send).toHaveBeenCalledExactlyOnceWith({
    guest: true,
    type: "confirm",
  });
}

test(
  "read and delete failures retry their own operations for an unnamed product",
  verifyRemoval,
);

test(
  "deletion requires the flag and grant and refuses confirmation without permission",
  verifyAccess,
);

export const messages = {
  cancel: "Cancel",
  close: "Close",
  confirm: { remove: "Delete", retry: "Try again" },
  failed: "It was not deleted: {message}",
  loading: "Reading the product…",
  paused: "Deleting products is paused for now.",
  refused: "Deleting a product needs a permission you do not have.",
  signIn: "Sign in to delete this product, then confirm again.",
  text: "It leaves the catalogue. DummyJSON keeps no writes, so the product can return when the catalogue reads again.",
  title: { named: "Delete {title}?", unnamed: "Delete this product?" },
};
