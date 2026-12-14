import { createActor } from "xstate";

import {
  clearTelemetry,
  dispatchTelemetry,
  getTelemetryHistory,
} from "framework";
import { build, make } from "framework/testing";

import describe, { context } from "./state";

export const prepare = () => ({ className: "", i18n: {}, locale: "en-US" });

test("the session story receives history and reset keeps recording", async () => {
  clearTelemetry();
  const props = prepare();

  const actor = createActor(
    build(
      {
        context,
        id: "story",
        services: {},
        states: () => make(describe, {}),
        version: "test",
      },
      props,
    ).machine,
    { input: props },
  ).start();

  try {
    dispatchTelemetry(undefined, { kind: "click" });
    await Promise.resolve();
    expect(actor.getSnapshot().context).toMatchObject({
      events: [expect.objectContaining({ kind: "click" })],
    });
    actor.send({ type: "reset" });
    expect(getTelemetryHistory()).toHaveLength(0);
    dispatchTelemetry(undefined, { kind: "click" });
    await Promise.resolve();
    expect(actor.getSnapshot().context).toMatchObject({
      events: [expect.objectContaining({ kind: "click" })],
    });
  } finally {
    actor.stop();
    clearTelemetry();
  }
});
