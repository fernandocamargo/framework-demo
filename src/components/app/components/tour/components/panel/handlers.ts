export const leave =
  ({ state: { send } }) =>
  () =>
    send({ type: "leave" });

export const back =
  ({ state: { send } }) =>
  () =>
    send({ type: "back" });

export const next =
  ({ state: { send } }) =>
  () =>
    send({ type: "next" });
