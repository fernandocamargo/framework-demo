import { follow } from "@/components/app/components/modal/helpers/listener";
import { describe } from "@/components/app/routes/products/routes/:id/routes/edit/helpers/values";

import { read as readTitle } from "./helpers/product";
import type { Context } from "./types";

export const description = "Read the product, confirm deletion and delete it.";

export const context = (): Context => ({
  error: "",
  needsSignIn: false,
  title: "",
});

export const read = ({ props: { id } }) => id;

export const remember = ({ event: { output } }) => ({
  title: readTitle(output),
});

export const rememberError = ({ event: { error } }) => ({
  error: describe(error),
});

export const clear = () => ({ error: "" });

export const requestSignIn = () => ({ needsSignIn: true });

export const isGuest = ({ event: { guest } }) => guest;

export const close = ({ props: { navigate, query } }) => {
  navigate(
    { pathname: "/products", search: query },
    { flushSync: true, preventScrollReset: true, viewTransition: true },
  );

  return undefined;
};

export const listen = ({ props: { intent } }) => ({
  target: intent,
  type: "cancel" as const,
});

export default ({ async: { read: load, remove } }) => ({
  active: {
    invoke: { input: listen, src: follow },
    states: {
      loading: {
        description: "Read the product before confirmation.",
        invoke: {
          input: read,
          onDone: { actions: remember, target: "confirming" },
          onError: { actions: rememberError, target: "unavailable" },
          src: load,
        },
        on: { cancel: { actions: close } },
      },
      unavailable: {
        description: "The product could not be read. Retry the read or cancel.",
        on: {
          cancel: { actions: close },
          confirm: [
            { actions: requestSignIn, guard: isGuest },
            { target: "loading" },
          ],
        },
      },
      confirming: {
        description: "Confirm deletion or cancel. A guest must sign in.",
        on: {
          cancel: { actions: close },
          confirm: [
            { actions: requestSignIn, guard: isGuest },
            { target: "removing" },
          ],
        },
      },
      removing: {
        description: "Send the deletion and remove the row immediately.",
        entry: clear,
        invoke: {
          input: read,
          onDone: { actions: close, target: "removed" },
          onError: { actions: rememberError, target: "failed" },
          src: remove,
        },
      },
      failed: {
        description: "The delete failed. Retry the delete or cancel.",
        on: {
          cancel: { actions: close },
          confirm: [
            { actions: requestSignIn, guard: isGuest },
            { target: "removing" },
          ],
        },
      },
      removed: { description: "The deletion succeeded and the dialog closes." },
    },
  },
});

export const examples = {
  "active.confirming": { context: { title: "Lamp A" } },
  "active.failed": {
    context: { error: "The server answered 500.", title: "Lamp A" },
  },
  "active.removing": { context: { title: "Lamp A" } },
  "active.unavailable": { context: { error: "The server answered 500." } },
};
