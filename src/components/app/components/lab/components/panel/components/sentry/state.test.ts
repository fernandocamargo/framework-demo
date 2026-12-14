import { createActor } from "xstate";

import {
  isReadProbeArmed,
  isRenderProbeArmed,
} from "@/services/lab/helpers/probe";
import { build, intlOf, make, messagesOf } from "framework/testing";

import { probeHandler, probeRead, probeRender, reset } from "./handlers";
import { split } from "./helpers/events";
import messages from "./i18n";
import describe, { context } from "./state";

export const prepare = () => ({
  className: "",
  configured: false,
  events: [],
  host: undefined,
  i18n: messagesOf(
    { default: messages },
    "en-US",
    undefined,
    "components/app/components/lab/components/panel/components/sentry",
  ),
  intl: intlOf(),
  loaded: false,
  locale: "en-US",
  projectId: undefined,
  release: undefined,
  stage: "test",
});

test("sentry probe state starts idle, arms read and render surfaces cleanly, and disarms on reset", () => {
  const props = prepare();

  const actor = createActor(
    build(
      {
        context,
        id: "lab-sentry",
        services: {},
        states: () => make(describe, {}),
        version: "test",
      },
      props,
    ).machine,
    { input: props },
  ).start();

  try {
    expect(actor.getSnapshot().hasTag("idle")).toBe(true);
    expect(isReadProbeArmed()).toBe(false);
    expect(isRenderProbeArmed()).toBe(false);

    const send = actor.send.bind(actor);

    expect(() => make(probeHandler, {})()).toThrow(
      "Sentry handler-surface probe from Network lab",
    );

    make(probeRead, { state: { send } })();
    expect(actor.getSnapshot().hasTag("probingRead")).toBe(true);
    expect(isReadProbeArmed()).toBe(true);
    expect(isRenderProbeArmed()).toBe(false);

    make(probeRender, { state: { send } })();
    expect(actor.getSnapshot().hasTag("probingRender")).toBe(true);
    expect(isReadProbeArmed()).toBe(false);
    expect(isRenderProbeArmed()).toBe(true);

    make(reset, { state: { send } })();
    expect(actor.getSnapshot().hasTag("idle")).toBe(true);
    expect(isReadProbeArmed()).toBe(false);
    expect(isRenderProbeArmed()).toBe(false);

    expect(split("abc123 · [render] render-probe: boom")).toEqual({
      eventId: "abc123",
      summary: "render-probe: boom",
      surface: "render",
    });
  } finally {
    actor.stop();
  }
});
