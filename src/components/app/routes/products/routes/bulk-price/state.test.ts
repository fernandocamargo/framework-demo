import { effectTsResolver } from "@hookform/resolvers/effect-ts";
import { createFormControl } from "react-hook-form";
import type { NavigateOptions, To } from "react-router";
import { createActor, waitFor } from "xstate";

import { products } from "@/clients/dummyjson/fixtures";
import { read as permissions } from "@/services/auth/helpers/permissions";
import type { Page, Price, Product, Query } from "@/services/products/types";
import { build, intlOf, make, messagesOf } from "framework/testing";

import decide from "./acl";
import defaults from "./forms/change";
import schema from "./forms/change/schema";
import { send as submit } from "./helpers/submission";
import messages from "./i18n";
import describe, { context } from "./state";
import type { Context } from "./types";

export const start = (
  percent: number,
  allowed = true,
  priceChange: null | number = null,
) => {
  const form = createForm();

  const unsubscribe = form.subscribe({
    callback: ignore,
    formState: { values: true },
  });

  const navigate =
    vi.fn<(target: number | To, options?: NavigateOptions) => void>();

  const read = vi
    .fn<(query: Query, signal?: AbortSignal) => Promise<Page>>()
    .mockResolvedValue({
      items: products,
      page: 1,
      pages: 1,
      total: products.length,
    });

  const save = vi
    .fn<(price: Price, signal?: AbortSignal) => Promise<Product>>()
    .mockResolvedValue(products[0]!);

  const props = {
    acl: { allowed },
    categories: [],
    className: "",
    flags: { largeChangeAt: 50 },
    forms: { change: connect(form) },
    i18n: messagesOf(
      { default: messages },
      "en-US",
      undefined,
      "components/app/routes/products/routes/bulk-price",
    ),
    intl: intlOf(),
    locale: "en-US",
    navigate,
    priceChange,
    query: "?q=lamp&category=lighting&sort=price:desc&page=2&extra=keep",
  };

  const states = () => make(describe, { async: { read, save } });

  const actor = createActor(
    build<Context, typeof props, object>(
      { context, id: "bulk-price", services: {}, states, version: "test" },
      props,
    ).machine,
    { input: props },
  ).start();

  form.setValue("direction", "increase");
  form.setValue("percent", String(percent));

  return { actor, form, navigate, props, read, save, unsubscribe };
};

export async function verifyThreshold(percent: number) {
  const { actor, form, navigate, save, unsubscribe } = start(percent);

  try {
    await waitFor(actor, (snapshot) => snapshot.hasTag("choosing"));
    expect(form.getValues("selected")).toEqual(
      products.map((item) => String(item.id)),
    );
    form.setValue("selected", ["1"]);
    actor.send({ type: "next" });
    await form.handleSubmit(submit.bind(undefined, actor.send))();
    expect(actor.getSnapshot().hasTag("previewing")).toBe(true);
    actor.send({
      allowed: true,
      largeChangeAt: 50,
      priceChange: null,
      type: "apply",
    });
    expect(actor.getSnapshot().hasTag("confirmingLargeChange")).toBe(
      percent > 50,
    );
    expect(save).toHaveBeenCalledTimes(percent > 50 ? 0 : 1);

    if (percent > 50) {
      actor.send({ type: "back" });
      actor.send({
        allowed: true,
        largeChangeAt: 50,
        priceChange: null,
        type: "apply",
      });
      actor.send({ allowed: true, priceChange: null, type: "confirm" });
    }

    actor.send({ type: "close" });
    expect(navigate).not.toHaveBeenCalled();
    await waitFor(actor, (snapshot) => snapshot.hasTag("summary"));
    expect(save).toHaveBeenCalledExactlyOnceWith(
      { id: 1, price: Math.round(30 * (1 + percent / 100) * 100) / 100 },
      expect.any(AbortSignal),
    );
    actor.send({ allowed: true, priceChange: null, type: "retryFailed" });
    expect(save).toHaveBeenCalledOnce();
    actor.send({ type: "close" });
    expect(navigate).toHaveBeenCalledExactlyOnceWith(
      {
        pathname: "/products",
        search: "?q=lamp&category=lighting&sort=price:desc&page=2&extra=keep",
      },
      { flushSync: true, preventScrollReset: true, viewTransition: true },
    );
  } finally {
    actor.stop();
    unsubscribe();
  }
}

export async function verifyFailures() {
  const { actor, form, read, save, unsubscribe } = start(15);
  save.mockRejectedValueOnce(new Error("Refused"));

  try {
    await waitFor(actor, (snapshot) => snapshot.hasTag("choosing"));
    read.mockRejectedValueOnce(new Error("Read refused"));
    actor.send({ category: "lighting", type: "category" });
    await waitFor(actor, (snapshot) => snapshot.hasTag("choosing"));
    expect(actor.getSnapshot().context).toMatchObject({
      error: "Read refused",
    });
    actor.send({ type: "retry" });
    await waitFor(actor, (snapshot) => snapshot.hasTag("choosing"));
    form.setValue("selected", []);
    actor.send({ type: "next" });
    expect(actor.getSnapshot().hasTag("choosing")).toBe(true);
    form.setValue("selected", ["1", "2"]);
    actor.send({ type: "next" });
    actor.send({
      type: "preview",
      values: {
        category: "",
        direction: "increase",
        percent: 0,
        selected: ["1"],
      },
    });
    expect(actor.getSnapshot().hasTag("settingRule")).toBe(true);
    await form.handleSubmit(submit.bind(undefined, actor.send))();
    actor.send({
      allowed: true,
      largeChangeAt: 50,
      priceChange: null,
      type: "apply",
    });
    await waitFor(actor, (snapshot) => snapshot.hasTag("summary"));
    expect(save).toHaveBeenCalledTimes(2);
    expect(actor.getSnapshot().context).toMatchObject({
      results: [
        { error: "Refused", id: 1 },
        { error: null, id: 2 },
      ],
    });
    actor.send({ allowed: true, priceChange: null, type: "retryFailed" });
    await waitFor(actor, (snapshot) => snapshot.hasTag("summary"));
    expect(save).toHaveBeenCalledTimes(3);
    expect(save).toHaveBeenLastCalledWith(
      { id: 1, price: 34.5 },
      expect.any(AbortSignal),
    );
    expect(actor.getSnapshot().context).toMatchObject({
      results: [
        { error: null, id: 2 },
        { error: null, id: 1 },
      ],
    });
  } finally {
    actor.stop();
    unsubscribe();
  }
}

export async function verifyRefusal({
  allowed,
  limit,
}: {
  allowed: boolean;
  limit: null | number;
}) {
  const { actor, form, save, unsubscribe } = start(25, allowed, limit);

  try {
    await waitFor(actor, (snapshot) => snapshot.hasTag("choosing"));
    actor.send({ type: "next" });
    await form.handleSubmit(submit.bind(undefined, actor.send))();
    actor.send({
      allowed,
      largeChangeAt: 50,
      priceChange: limit,
      type: "apply",
    });
    actor.send({ allowed, priceChange: limit, type: "confirm" });
    expect(actor.getSnapshot().hasTag("previewing")).toBe(true);
    expect(save).not.toHaveBeenCalled();
  } finally {
    actor.stop();
    unsubscribe();
  }
}

export function verifyGrants() {
  for (const role of ["admin", "moderator", "user", "guest"] as const)
    expect(make(decide, { acl: permissions(role) })).toBe(
      role === "admin" || role === "moderator",
    );
}

test.each([15, 50, 60])(
  "a %s percent change confirms only above the flag and saves once",
  verifyThreshold,
);

test(
  "read failure retries and sequential writes retry only refused prices",
  verifyFailures,
);

test.each([
  { allowed: false, limit: null },
  { allowed: true, limit: 20 },
])(
  "permission allowed=$allowed and limit=$limit guard the write",
  verifyRefusal,
);

test(
  "only the old price update grant permits the route and link",
  verifyGrants,
);

export const createForm = () =>
  createFormControl({
    defaultValues: defaults,
    resolver: effectTsResolver(schema),
  });

export const ignore = () => undefined;

export const subscribe = () => ignore;

export const isInvalid = () => false;

export const field = <Name extends keyof typeof defaults>(
  form: ReturnType<typeof createForm>,
  name: Name,
) => ({ form, name, read: isInvalid, subscribe });

export const connect = (form: ReturnType<typeof createForm>) => ({
  control: form,
  fields: {
    category: field(form, "category"),
    direction: field(form, "direction"),
    percent: field(form, "percent"),
    selected: field(form, "selected"),
  },
  submit: form.handleSubmit,
});

export async function verifyConfirmationAccess() {
  const { actor, form, save, unsubscribe } = start(60);

  try {
    await waitFor(actor, (snapshot) => snapshot.hasTag("choosing"));
    form.setValue("selected", ["1"]);
    actor.send({ type: "next" });
    await form.handleSubmit(submit.bind(undefined, actor.send))();
    actor.send({
      allowed: true,
      largeChangeAt: 50,
      priceChange: null,
      type: "apply",
    });
    expect(actor.getSnapshot().hasTag("confirmingLargeChange")).toBe(true);
    actor.send({ allowed: false, priceChange: null, type: "confirm" });
    expect(save).not.toHaveBeenCalled();
    actor.send({ allowed: true, priceChange: 20, type: "confirm" });
    expect(save).not.toHaveBeenCalled();
    actor.send({ type: "close" });
    expect(actor.getSnapshot().hasTag("previewing")).toBe(true);
    actor.send({
      allowed: true,
      largeChangeAt: 50,
      priceChange: null,
      type: "apply",
    });
    actor.send({ allowed: true, priceChange: null, type: "confirm" });
    await waitFor(actor, (snapshot) => snapshot.hasTag("summary"));
    expect(save).toHaveBeenCalledOnce();
  } finally {
    actor.stop();
    unsubscribe();
  }
}

test(
  "the second confirmation checks the latest grant and person limit",
  verifyConfirmationAccess,
);
