import type { MouseEvent } from "react";

export const inspect =
  ({ state: { send } }) =>
  (event: MouseEvent<HTMLButtonElement>) =>
    send({ id: event.currentTarget.value, type: "inspect" });

export const retry =
  ({ feed }) =>
  () =>
    feed.retry();
