import type { ChangeEvent } from "react";

import { invalid, send as sendPreview } from "./helpers/submission";

export const submit = ({
  forms: {
    change: { submit },
  },
  state: { send },
}) => submit(sendPreview.bind(undefined, send), invalid.bind(undefined, send));

export const next =
  ({ state: { send } }) =>
  () =>
    send({ type: "next" });

export const back =
  ({ state: { send } }) =>
  () =>
    send({ type: "back" });

export const close =
  ({ state: { send } }) =>
  () =>
    send({ type: "close" });

export const apply =
  ({ state: { send } }) =>
  () =>
    send({ type: "apply" });

export const confirm =
  ({ state: { send } }) =>
  () =>
    send({ type: "confirm" });

export const retry =
  ({ state: { send } }) =>
  () =>
    send({ type: "retry" });

export const retryFailed =
  ({ state: { send } }) =>
  () =>
    send({ type: "retryFailed" });

export const category =
  ({ state: { send } }) =>
  (event: ChangeEvent<HTMLSelectElement>) =>
    send({ category: event.target.value, type: "category" });

export const preview = ({
  forms: {
    change: { submit },
  },
  state: { send },
}) => submit(sendPreview.bind(undefined, send), invalid.bind(undefined, send));
