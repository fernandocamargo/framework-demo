import { effectTsResolver } from "@hookform/resolvers/effect-ts";
import { createFormControl } from "react-hook-form";
import type { NavigateOptions, To } from "react-router";
import { createActor, waitFor } from "xstate";

import { create, send } from "@/components/app/components/modal/helpers/intent";
import type { Changes } from "@/services/products/types";
import { build, intlOf, make, messagesOf } from "framework/testing";

import seed from "./forms/product";
import schema from "./forms/product/schema";
import { send as submitChanges } from "./helpers/submission";
import describe, { context, isDirty, rememberRead } from "./state";

export const defaults = {
  brand: "North",
  category: "lighting",
  description: "Lamp",
  price: "30",
  stock: "0",
  title: "Lamp A",
};

export const changes: Changes = {
  ...defaults,
  price: 42,
  stock: 3,
  title: "Changed lamp",
};

export function verifyConfirmation() {
  const form = createFormControl({
    defaultValues: defaults,
    resolver: effectTsResolver(schema),
  });

  const navigate =
    vi.fn<(destination: number | To, options?: NavigateOptions) => void>();

  const props = {
    acl: { allowed: true },
    className: "",
    defaults,
    forms: {
      product: connect(form),
    },
    i18n: messagesOf(
      { default: messages },
      "en-US",
      undefined,
      "components/app/routes/products/routes/:id/routes/edit",
    ),
    id: 1,
    intent: create(),
    intl: intlOf(),
    locale: "en-US",
    navigate,
    options: [],
    query: "?q=lamp",
  };

  expect(
    make(isDirty, { context: context(), event: { type: "close" }, props }),
  ).toBe(false);
  form.setValue("title", "Changed lamp", { shouldDirty: true });
  const dirty = props;
  expect(
    make(isDirty, {
      context: context(),
      event: { type: "close" },
      props: dirty,
    }),
  ).toBe(true);

  const save = vi
    .fn<
      (
        input: { changes: Changes; id?: number },
        signal?: AbortSignal,
      ) => Promise<void>
    >()
    .mockResolvedValue(undefined);

  const states = () => make(describe, { async: { save } });

  const actor = createActor(
    build(
      { context, id: "editor-confirm", services: {}, states, version: "test" },
      dirty,
    ).machine,
    { input: dirty },
  ).start();

  try {
    expect(send(dirty.intent)).toBe(false);
    expect(actor.getSnapshot().hasTag("confirmingDiscard")).toBe(true);
    expect(navigate).not.toHaveBeenCalled();
    actor.send({ type: "keepEditing" });
    expect(actor.getSnapshot().hasTag("editing")).toBe(true);
    expect(send(dirty.intent)).toBe(false);
    actor.send({ type: "discard" });
    expect(navigate).toHaveBeenCalledExactlyOnceWith(
      { pathname: "/products", search: "?q=lamp" },
      { flushSync: true, preventScrollReset: true, viewTransition: true },
    );
    actor.send({ type: "keepEditing" });
    form.reset(dirty.defaults);
    expect(send(dirty.intent)).toBe(false);
    expect(navigate).toHaveBeenCalledTimes(2);
  } finally {
    actor.stop();
  }
}

export async function verifySaving(confirmDiscard: boolean) {
  const form = createFormControl({
    defaultValues: defaults,
    resolver: effectTsResolver(schema),
  });

  const navigate =
    vi.fn<(destination: number | To, options?: NavigateOptions) => void>();

  const save = vi
    .fn<
      (
        input: { changes: Changes; id?: number },
        signal?: AbortSignal,
      ) => Promise<void>
    >()
    .mockRejectedValueOnce(new Error("Refused"))
    .mockResolvedValueOnce(undefined);

  const states = () => make(describe, { async: { save } });

  const props = {
    acl: { allowed: true },
    className: "",
    defaults,
    forms: {
      product: connect(form),
    },
    i18n: messagesOf(
      { default: messages },
      "en-US",
      undefined,
      "components/app/routes/products/routes/:id/routes/edit",
    ),
    id: 1,
    intent: create(),
    intl: intlOf(),
    locale: "en-US",
    navigate,
    options: [],
    query: "?q=lamp",
  };

  const actor = createActor(
    build(
      { context, id: "editor-save", services: {}, states, version: "test" },
      props,
    ).machine,
    { input: props },
  ).start();

  const draft = { ...defaults, price: "42", stock: "3", title: changes.title };

  const latest = {
    ...draft,
    price: "47.50",
    stock: "4",
    title: "Second attempt",
  };

  try {
    form.reset(draft);
    actor.send({ changes, type: "save" });
    expect(save).toHaveBeenNthCalledWith(
      1,
      { changes, id: 1 },
      expect.any(AbortSignal),
    );
    expect(send(props.intent)).toBe(false);
    expect(actor.getSnapshot().hasTag("saving")).toBe(true);
    expect(navigate).not.toHaveBeenCalled();
    await waitFor(actor, (snapshot) => snapshot.hasTag("failed"));
    expect(actor.getSnapshot().context).toEqual({
      changed: false,
      error: "Refused",
    });
    expect(navigate).not.toHaveBeenCalled();
    expect(form.getValues()).toEqual(draft);
    form.setValue("title", latest.title, { shouldDirty: true });
    form.setValue("price", latest.price, { shouldDirty: true });
    form.setValue("stock", latest.stock, { shouldDirty: true });
    const prompted = confirmDiscard && !send(props.intent);

    expect(prompted).toBe(confirmDiscard);
    expect(actor.getSnapshot().hasTag("confirmingDiscard")).toBe(
      confirmDiscard,
    );

    if (confirmDiscard) actor.send({ type: "keepEditing" });

    await form.handleSubmit(
      submitChanges.bind(undefined, actor.send, true, "save"),
    )();
    await waitFor(actor, (snapshot) => snapshot.hasTag("saved"));
    expect(save).toHaveBeenCalledTimes(2);
    expect(save).toHaveBeenLastCalledWith(
      {
        changes: { ...changes, price: 47.5, stock: 4, title: "Second attempt" },
        id: 1,
      },
      expect.any(AbortSignal),
    );
    expect(form.getValues()).toEqual(latest);
    expect(actor.getSnapshot().context).toEqual({ changed: false, error: "" });
    expect(navigate).toHaveBeenCalledOnce();
  } finally {
    actor.stop();
  }
}

test(
  "the editor confirms dirty dismissal and retains the catalogue query",
  verifyConfirmation,
);

test.each([false, true])(
  "a failed save retains the draft and retries the latest submitted values after discard prompt=%s",
  verifySaving,
);

export const ignore = () => undefined;

export const subscribe = () => ignore;

export const isInvalid = () => undefined;

export const start = () =>
  createFormControl({
    defaultValues: defaults,
    resolver: effectTsResolver(schema),
  });

export const field = <Name extends keyof typeof defaults>(
  form: ReturnType<typeof start>,
  name: Name,
) => ({
  change: form.register(name).onChange,
  form,
  id: `${name}-error`,
  name,
  read: isInvalid,
  subscribe,
});

export const connect = (form: ReturnType<typeof start>) => ({
  control: form,
  fields: {
    brand: field(form, "brand"),
    category: field(form, "category"),
    description: field(form, "description"),
    price: field(form, "price"),
    stock: field(form, "stock"),
    title: field(form, "title"),
  },
  submit:
    (
      onValid: Parameters<typeof form.handleSubmit>[0],
      onInvalid?: Parameters<typeof form.handleSubmit>[1],
    ) =>
    async () => {
      await form.handleSubmit(onValid, onInvalid)();
    },
});

export const messages = {
  cancel: "Cancel",
  close: "Close",
  conflict: {
    message: "The product changed.",
    mine: "Save mine anyway",
    theirs: "Discard mine and reload",
  },
  creating: "New product",
  discard: {
    discard: "Discard changes",
    keep: "Keep editing",
    text: "Your changes have not been saved.",
    title: "Discard unsaved changes?",
  },
  failed: "The product could not be saved: {message}",
  fields: {
    brand: "Brand",
    category: "Category",
    choose: "Choose a category",
    description: "Description",
    price: "Price",
    stock: "Stock",
    title: "Title",
  },
  keys: { save: "Save the product" },
  loading: "Reading the product…",
  problems: {
    category: "Choose a category.",
    price: {
      default: "Enter a price above zero.",
      missing: "Enter a price.",
      number: "Use digits for the price, for example 19.99.",
    },
    stock: {
      default: "Enter a stock count of zero or more.",
      integer: "Enter a whole stock count, for example 12.",
      missing: "Enter a stock count.",
      number: "Use digits for the stock count, for example 12.",
    },
    title: "Enter a title.",
  },
  readOnly: "You do not have permission to change this product.",
  save: "Save product",
  title: "Edit product",
  unavailable: {
    message: "Check your connection, then try again.",
    retry: "Try again",
    title: "The product could not be read",
  },
};

export async function verifyConflict(
  choice: "keepMine" | "takeTheirs",
  refuses: boolean,
) {
  const original = { ...changes, id: 1, stock: 8 };
  const current = { ...original, stock: 0 };
  const form = start();
  form.reset({ ...defaults, price: "42", stock: "8", title: changes.title });
  form.setValue("title", "My draft", { shouldDirty: true });
  const save = vi.fn<() => Promise<void>>();

  if (refuses) save.mockRejectedValueOnce(new Error("Refused"));
  save.mockResolvedValue(undefined);
  const navigate = vi.fn<() => void>();

  const props = {
    defaults,
    forms: { product: connect(form) },
    id: 1,
    intent: create(),
    navigate,
    product: original,
    query: "?q=lamp",
  };

  const states = () => make(describe, { async: { save } });

  const actor = createActor(
    build(
      { context, id: "editor-conflict", services: {}, states, version: "test" },
      props,
    ).machine,
    { input: props },
  ).start();

  const draft = { ...original, title: "My draft" };
  const submitted = { ...changes, stock: draft.stock, title: draft.title };

  try {
    actor.send({ data: current, type: "read" });
    actor.send({ changes: submitted, type: "save" });
    expect(actor.getSnapshot().hasTag("conflict")).toBe(true);
    expect(save).not.toHaveBeenCalled();
    expect(form.getValues().title).toBe("My draft");
    expect(navigate).not.toHaveBeenCalled();

    if (choice === "takeTheirs")
      actor.send({ product: current, type: "takeTheirs" });
    else actor.send({ changes: submitted, type: "keepMine" });

    expect(actor.getSnapshot().hasTag("editing")).toBe(choice === "takeTheirs");
    expect(actor.getSnapshot().hasTag("overwriting")).toBe(
      choice === "keepMine",
    );
    expect(form.getValues()).toEqual({
      ...defaults,
      price: "42",
      stock: choice === "takeTheirs" ? "0" : "8",
      title: choice === "takeTheirs" ? changes.title : "My draft",
    });
    expect(save).toHaveBeenCalledTimes(choice === "takeTheirs" ? 0 : 1);
    expect(actor.getSnapshot().context).toEqual({
      baseline: choice === "takeTheirs" ? current : original,
      changed: choice === "keepMine",
      error: "",
    });
    expect(
      make(isDirty, {
        context: {
          baseline: choice === "takeTheirs" ? current : original,
          changed: choice === "keepMine",
          error: "",
        },
        event: { type: "close" },
        props,
      }),
    ).toBe(choice === "keepMine");

    if (choice === "takeTheirs")
      actor.send({
        changes: { ...submitted, stock: 0 },
        type: "save",
      });

    if (refuses) {
      await waitFor(actor, (snapshot) => snapshot.hasTag("failed"));
      verifyRetained(form, choice);
      actor.send({ changes: submitted, type: "save" });
      verifyRetried(actor, choice);

      if (choice === "keepMine")
        actor.send({ changes: submitted, type: "keepMine" });
    }

    await waitFor(actor, (snapshot) => snapshot.hasTag("saved"));
    expect(save).toHaveBeenLastCalledWith(
      {
        changes:
          choice === "takeTheirs" && !refuses
            ? { ...submitted, stock: 0 }
            : submitted,
        id: 1,
      },
      expect.any(AbortSignal),
    );
    expect(navigate).toHaveBeenCalledOnce();
  } finally {
    actor.stop();
  }
}

export const verifyRetained = (
  form: ReturnType<typeof start>,
  choice: "keepMine" | "takeTheirs",
) => {
  expect(form.getValues().title).toBe(
    choice === "keepMine" ? "My draft" : changes.title,
  );
};

export const verifyRetried = (
  actor: { getSnapshot(): { hasTag(tag: string): boolean } },
  choice: "keepMine" | "takeTheirs",
) => {
  expect(actor.getSnapshot().hasTag("conflict")).toBe(choice === "keepMine");
};

test.each([
  ["takeTheirs", false],
  ["takeTheirs", true],
  ["keepMine", false],
  ["keepMine", true],
] as const)(
  "conflict choice=%s retains the correct form and handles refusal=%s",
  verifyConflict,
);

export function verifyReads() {
  const baseline = { ...changes, id: 1 };
  const remembered = { baseline, changed: false, error: "" };

  expect(
    make(rememberRead, {
      context: remembered,
      event: { data: { ...baseline }, type: "read" },
    }),
  ).toEqual({ changed: false });
  expect(
    make(rememberRead, {
      context: remembered,
      event: { data: { ...baseline, stock: 0 }, type: "read" },
    }),
  ).toEqual({ changed: true });
}

test(
  "an equal refetch or rollback keeps the baseline while changed product values conflict",
  verifyReads,
);

export async function verifyReloadClose(editAfterReload: boolean) {
  const original = {
    ...changes,
    brand: "",
    id: 2,
    price: 50,
    stock: 4,
    title: "Lamp B",
  };

  const current = { ...original, stock: 0 };
  const initial = seed({ routes: { data: original } });

  const form = createFormControl({
    defaultValues: initial,
    resolver: effectTsResolver(schema),
    shouldUnregister: true,
  });

  const unsubscribe = form.subscribe({
    callback: ignore,
    formState: { dirtyFields: true },
  });

  for (const name of [
    "brand",
    "category",
    "description",
    "price",
    "stock",
    "title",
  ] as const)
    form.register(name);

  form.setValue("title", "My lamp", { shouldDirty: true });

  const navigate =
    vi.fn<(destination: number | To, options?: NavigateOptions) => void>();

  const save = vi.fn<() => Promise<void>>().mockResolvedValue(undefined);

  const props = {
    defaults: initial,
    forms: { product: connect(form) },
    id: original.id,
    intent: create(),
    navigate,
    product: original,
    query: "?q=lamp",
  };

  const states = () => make(describe, { async: { save } });

  const actor = createActor(
    build(
      {
        context,
        id: "editor-reload-close",
        services: {},
        states,
        version: "test",
      },
      props,
    ).machine,
    { input: props },
  ).start();

  try {
    actor.send({ data: current, type: "read" });
    await form.handleSubmit(
      submitChanges.bind(undefined, actor.send, true, "save"),
    )();
    expect(actor.getSnapshot().hasTag("conflict")).toBe(true);
    actor.send({ product: current, type: "takeTheirs" });
    expect(actor.getSnapshot().hasTag("editing")).toBe(true);
    expect(form.getFieldState("title").isDirty).toBe(false);
    expect(form.getFieldState("stock").isDirty).toBe(false);

    if (editAfterReload) {
      form.register("title");
      form.setValue("title", "", { shouldDirty: true });
    }

    actor.send({ type: "close" });
    expect(actor.getSnapshot().hasTag("confirmingDiscard")).toBe(
      editAfterReload,
    );
    expect(navigate.mock.calls).toEqual(
      editAfterReload
        ? []
        : [
            [
              { pathname: "/products", search: "?q=lamp" },
              {
                flushSync: true,
                preventScrollReset: true,
                viewTransition: true,
              },
            ],
          ],
    );
    expect(save).not.toHaveBeenCalled();
  } finally {
    actor.stop();
    unsubscribe();
  }
}

test.each([false, true])(
  "reload establishes the form baseline and Close confirms only subsequent edits=%s",
  verifyReloadClose,
);
