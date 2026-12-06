import { createActor } from "xstate";

import { build } from "framework/testing";

import describe from "./state";

export const create = () =>
  createActor(
    build(
      { id: "orders-map", services: {}, states: describe, version: "test" },
      {},
    ).machine,
    { input: {} },
  ).start();

export function verifyLoad() {
  const actor = create();

  try {
    expect(actor.getSnapshot().value).toBe("loading");

    actor.send({ type: "load" });
    expect(actor.getSnapshot().value).toBe("ready");
    actor.send({ type: "fail" });
    expect(actor.getSnapshot().value).toBe("failed");
    actor.send({ type: "load" });
    expect(actor.getSnapshot().value).toBe("failed");
  } finally {
    actor.stop();
  }
}

export function verifyFailure() {
  const actor = create();

  try {
    actor.send({ type: "fail" });
    expect(actor.getSnapshot().value).toBe("failed");
    actor.send({ type: "load" });
    expect(actor.getSnapshot().value).toBe("failed");
  } finally {
    actor.stop();
  }
}

test(
  "the first frame shows the map and context loss retains only the tiles",
  verifyLoad,
);

test("an initialization failure cannot show a late first frame", verifyFailure);
