import { invoke, send as submitChanges } from "./helpers/submission";

export const submit = ({
  acl: { allowed },
  forms: {
    product: { submit },
  },
  state: { send },
}) => submit(submitChanges.bind(undefined, send, allowed, "save"));

export const close =
  ({ state: { send } }) =>
  () =>
    send({ type: "close" });

export const discard =
  ({ state: { send } }) =>
  () =>
    send({ type: "discard" });

export const keepEditing =
  ({ state: { send } }) =>
  () =>
    send({ type: "keepEditing" });

export const save = ({
  acl: { allowed },
  forms: {
    product: { submit },
  },
  state: { send },
}) =>
  invoke.bind(
    undefined,
    submit(submitChanges.bind(undefined, send, allowed, "save")),
  );

export const takeTheirs =
  ({ product, state: { send } }) =>
  () =>
    send({ product, type: "takeTheirs" });

export const keepMine = ({
  acl: { allowed },
  forms: {
    product: { submit },
  },
  state: { send },
}) =>
  invoke.bind(
    undefined,
    submit(submitChanges.bind(undefined, send, allowed, "keepMine")),
  );
