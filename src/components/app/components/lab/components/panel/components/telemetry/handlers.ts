export const reset =
  ({ state: { send } }) =>
  () => {
    send({ type: "reset" });
  };
