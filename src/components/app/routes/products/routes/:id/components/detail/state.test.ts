import { createActor } from "xstate";

import { build, make } from "framework/testing";

import { next, previous, select } from "./handlers";
import describe, { context } from "./state";

export const createGallery = (images: string[]) => {
  const props = { images };
  const states = () => make(describe, {});

  return createActor(
    build(
      { context, id: "product-gallery", services: {}, states, version: "test" },
      props,
    ).machine,
    { input: props },
  ).start();
};

test("next and previous wrap cleanly across multi-image galleries and select clamps bounds", () => {
  const actor = createGallery(["a.jpg", "b.jpg", "c.jpg"]);

  try {
    expect(actor.getSnapshot().hasTag("browsing")).toBe(true);
    expect(actor.getSnapshot().context).toMatchObject({ index: 0 });

    actor.send({ type: "next" });
    expect(actor.getSnapshot().context).toMatchObject({ index: 1 });

    actor.send({ type: "next" });
    expect(actor.getSnapshot().context).toMatchObject({ index: 2 });

    actor.send({ type: "next" });
    expect(actor.getSnapshot().context).toMatchObject({ index: 0 });

    actor.send({ type: "previous" });
    expect(actor.getSnapshot().context).toMatchObject({ index: 2 });

    actor.send({ index: 1, type: "select" });
    expect(actor.getSnapshot().context).toMatchObject({ index: 1 });

    actor.send({ index: 99, type: "select" });
    expect(actor.getSnapshot().context).toMatchObject({ index: 2 });

    actor.send({ index: -4, type: "select" });
    expect(actor.getSnapshot().context).toMatchObject({ index: 0 });
  } finally {
    actor.stop();
  }
});

test("an empty gallery stays clamped at index 0 for every event", () => {
  const actor = createGallery([]);

  try {
    actor.send({ type: "next" });
    actor.send({ type: "previous" });
    actor.send({ index: 3, type: "select" });
    expect(actor.getSnapshot().context).toMatchObject({ index: 0 });
  } finally {
    actor.stop();
  }
});

test("gallery handlers forward directional transitions and skip selecting the current index", () => {
  const advance = vi.fn<() => void>();
  const rewind = vi.fn<() => void>();

  const send =
    vi.fn<
      (
        event:
          | { index: number; type: "select" }
          | { type: "next" }
          | { type: "previous" },
      ) => void
    >();

  make(next, { state: { events: { next: advance } } })();
  make(previous, { state: { events: { previous: rewind } } })();
  make(select, { state: { context: { index: 1 }, send } })(1);
  make(select, { state: { context: { index: 1 }, send } })(2);
  make(select, { state: { context: { index: 2 }, send } })(0);

  expect(advance).toHaveBeenCalledOnce();
  expect(rewind).toHaveBeenCalledOnce();
  expect(send).toHaveBeenNthCalledWith(1, { index: 2, type: "select" });
  expect(send).toHaveBeenNthCalledWith(2, { index: 0, type: "select" });
});
