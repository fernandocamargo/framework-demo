import {
  modelPaths,
  runModelPaths,
} from "@everything-dies/death-by-a-thousand-cuts/testing";
import { createActor } from "xstate";
import type { StateValue } from "xstate";

import { build, intlOf, make, messagesOf } from "framework/testing";

import messages from "./i18n";
import describe, { context } from "./state";

export const props = () => ({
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

export const events = {
  record: [
    {
      batch: {
        folders: ["components/app/routes/products/components/results"],
        mounted: [],
      },
      type: "record",
    },
  ],
};

export const create = () => {
  const input = props();

  return createActor(
    build(
      {
        context,
        id: "lab-renders-paths",
        services: {},
        states: () => make(describe, {}),
        version: "test",
      },
      input,
    ).machine,
    { input },
  );
};

export const label = (value: StateValue) => JSON.stringify(value);

export const describeStep = ({
  event,
  from,
  to,
}: {
  event: { type: string };
  from: StateValue;
  to: StateValue;
}) => `${label(from)} -${event.type}-> ${label(to)}`;

test("model paths reach every state and take every transition of the render-cycle machine", () => {
  const paths = modelPaths(create().logic, { events });

  const taken = new Set(paths.flatMap(({ steps }) => steps.map(describeStep)));

  expect(paths.map(({ stateValue }) => stateValue)).toEqual(
    expect.arrayContaining(["off", "on"]),
  );
  expect([...taken].sort()).toEqual([
    '"off" -reset-> "off"',
    '"off" -toggle-> "on"',
    '"on" -record-> "on"',
    '"on" -reset-> "on"',
    '"on" -toggle-> "off"',
  ]);
});

test("a live actor follows every model path to the state the model predicts", async () => {
  const paths = await runModelPaths(
    create().logic,
    async ({ assertState, step }) => {
      const actor = create().start();

      try {
        assertState(actor.getSnapshot(), "off");
        await step(({ event, to }) => {
          actor.send(event);
          assertState(actor.getSnapshot(), to);
        });
      } finally {
        actor.stop();
      }
    },
    { events },
  );

  expect(paths.length).toBeGreaterThanOrEqual(2);
});
