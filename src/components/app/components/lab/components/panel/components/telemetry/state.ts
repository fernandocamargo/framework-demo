import { clearTelemetry } from "framework";

import { observe } from "./helpers/watch";
import type { Context } from "./types";

export const description = "Live session story";

export const context = (): Context => ({ events: [] });

export const record = ({ event: { events } }): Context => ({ events });

export const clear = (): Context => {
  clearTelemetry(true);

  return { events: [] };
};

export default () => ({
  active: {
    invoke: { src: observe },
    on: { record: { actions: record }, reset: { actions: clear } },
  },
});

export const examples = { active: { context: { events: [] } } };
