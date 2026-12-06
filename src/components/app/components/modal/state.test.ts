import { createActor } from "xstate";

import { build } from "framework/testing";

import describe, { context } from "./state";

export function verifyIntent() {
  const actor = createActor(
    build(
      {
        context,
        id: "modal-intent",
        services: {},
        states: describe,
        version: "test",
      },
      {},
    ).machine,
    { input: {} },
  ).start();

  try {
    const snapshot = actor.getSnapshot();

    expect(snapshot.status).toBe("active");
    expect(snapshot.context).toHaveProperty("intent", expect.any(EventTarget));
    actor.send({ type: "close" });
    expect(actor.getSnapshot().context).toBe(snapshot.context);
  } finally {
    actor.stop();
  }
}

test(
  "a modal actor retains its native intent for its mounted lifetime",
  verifyIntent,
);
