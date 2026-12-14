import { replaceEqualDeep } from "@tanstack/react-query";

import { follow } from "@/components/app/helpers/listener";
import { describe } from "@/components/app/routes/products/helpers/values";

import defaultsOf from "./forms/product";
import type { Context } from "./types";

export const description =
  "Read, edit and save a product, with confirmation before unsaved changes are discarded.";

export const context = (): Context => ({ changed: false, error: "" });

export const rememberBaseline = ({ props: { product } }) => ({
  baseline: product,
});

export const clear = () => ({ error: "" });

export const rememberError = ({ event: { error } }) => ({
  error: describe(error),
});

export const isDirty = ({
  props: {
    forms: {
      product: { control },
    },
  },
}) =>
  Object.keys(control.getValues(undefined, { dirtyFields: true })).length > 0;

export const rememberRead = ({ context: { baseline }, event: { data } }) => ({
  changed: replaceEqualDeep(baseline, data) !== baseline,
});

export const isConflict = ({ context: { baseline, changed } }) =>
  baseline?.id !== undefined && changed;

export const reload = ({
  event: { product },
  props: {
    forms: {
      product: { control },
    },
  },
}) => {
  control.reset(defaultsOf({ data: product }));

  return { baseline: product, changed: false, error: "" };
};

export const read = ({ event: { changes }, props: { id } }) => ({
  changes,
  id,
});

export const close = ({ props: { navigate, query } }) => {
  navigate(
    { pathname: "/products", search: query },
    { flushSync: true, preventScrollReset: true, viewTransition: true },
  );

  return undefined;
};

export const listen = ({ props: { intent } }) => ({
  target: intent,
  type: "close" as const,
});

export default ({ async: { save } }) => ({
  active: {
    invoke: { input: listen, src: follow },
    on: { read: { actions: rememberRead } },
    states: {
      loading: {
        always: "editing",
        description:
          "The route reads the product and categories before the form mounts.",
        entry: rememberBaseline,
      },
      editing: {
        description: "The person edits the product.",
        on: {
          close: [
            { guard: isDirty, target: "confirmingDiscard" },
            { actions: close },
          ],
          save: [
            { guard: isConflict, target: "conflict" },
            { target: "saving" },
          ],
        },
      },
      saving: {
        description: "The changes are sent. The form keeps its values.",
        entry: clear,
        invoke: {
          input: read,
          onDone: { actions: close, target: "saved" },
          onError: { actions: rememberError, target: "failed" },
          src: save,
        },
      },
      failed: {
        description:
          "The save failed. The person keeps the form values and can submit again.",
        on: {
          close: [
            { guard: isDirty, target: "confirmingDiscard" },
            { actions: close },
          ],
          save: [
            { guard: isConflict, target: "conflict" },
            { target: "saving" },
          ],
        },
      },
      conflict: {
        description:
          "The product changed after editing started. Choose the newer read or save the draft anyway.",
        on: {
          close: { actions: close },
          keepMine: "overwriting",
          takeTheirs: { actions: reload, target: "editing" },
        },
      },
      overwriting: {
        description: "Save the validated draft over the newer product.",
        entry: clear,
        invoke: {
          input: read,
          onDone: { actions: close, target: "saved" },
          onError: { actions: rememberError, target: "failed" },
          src: save,
        },
      },
      confirmingDiscard: {
        description: "The person chooses whether to discard unsaved changes.",
        on: { discard: { actions: close }, keepEditing: "editing" },
      },
      saved: {
        description: "The save succeeded and the dialog closes.",
      },
    },
  },
});

export const examples = {
  "active.conflict": {},
  "active.overwriting": {},
};
