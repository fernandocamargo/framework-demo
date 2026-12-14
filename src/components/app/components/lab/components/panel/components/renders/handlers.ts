export const toggle =
  ({ state: { send } }) =>
  () => {
    send({ type: "toggle" });
  };

export const reset =
  ({ state: { send } }) =>
  () => {
    send({ type: "reset" });
  };
