export const cancel =
  ({ state: { send } }) =>
  () =>
    send({ type: "cancel" });

export const confirm =
  ({ acl: { allowed }, guest, state: { send } }) =>
  () => {
    if (allowed) send({ guest, type: "confirm" });
  };
