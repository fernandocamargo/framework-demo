import { createActor } from "xstate";

import { isObservingRenderCycles } from "framework";
import { build, intlOf, make, messagesOf } from "framework/testing";

import { reset, toggle } from "./handlers";
import messages from "./i18n";
import describe, { context } from "./state";

export const prepare = () => ({
  className: "",
  i18n: messagesOf(
    { default: messages },
    "en-US",
    undefined,
    "components/app/components/lab/components/panel/components/renders",
  ),
  intl: intlOf(),
  locale: "en-US",
});

test("render-cycle state starts dormant, subscribes only when toggled on, accumulates commits, resets, and unsubscribes cleanly", () => {
  const props = prepare();

  const actor = createActor(
    build(
      {
        context,
        id: "lab-renders",
        services: {},
        states: () => make(describe, {}),
        version: "test",
      },
      props,
    ).machine,
    { input: props },
  ).start();

  try {
    expect(actor.getSnapshot().hasTag("off")).toBe(true);
    expect(isObservingRenderCycles()).toBe(false);

    const send = actor.send.bind(actor);
    make(toggle, { state: { send } })();
    expect(actor.getSnapshot().hasTag("on")).toBe(true);
    expect(isObservingRenderCycles()).toBe(true);

    actor.send({
      batch: {
        folders: ["components/app/routes/products/components/results"],
        mounted: [],
      },
      type: "record",
    });
    actor.send({
      batch: {
        folders: [
          "components/app/routes/products/components/results",
          "components/app/components/session",
        ],
        mounted: ["components/app/components/session"],
      },
      type: "record",
    });

    expect(actor.getSnapshot().context).toMatchObject({
      commits: 2,
      folders: {
        "components/app/components/session": {
          count: 1,
          mounted: true,
        },
        "components/app/routes/products/components/results": {
          count: 2,
          mounted: false,
        },
      },
    });

    make(reset, { state: { send } })();
    expect(actor.getSnapshot().context).toMatchObject({
      commits: 0,
      folders: {},
    });

    make(toggle, { state: { send } })();
    expect(actor.getSnapshot().hasTag("off")).toBe(true);
    expect(isObservingRenderCycles()).toBe(false);
  } finally {
    actor.stop();
  }
});
