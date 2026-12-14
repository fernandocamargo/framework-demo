import { mergeBatch } from "./helpers/format";
import { observe } from "./helpers/watch";
import type { Context } from "./types";

export const description =
  "Opt-in render-cycle observer: dormant until toggled on, then counts committed folders and highlights them.";

export const context = (): Context => ({
  commits: 0,
  folders: {},
  sequence: 0,
});

export const record = ({ context: current, event: { batch } }) =>
  mergeBatch(current, batch);

export const clear = (): Context => ({
  commits: 0,
  folders: {},
  sequence: 0,
});

export default () => ({
  off: {
    description: "Observer is dormant with zero runtime overhead.",
    on: {
      reset: { actions: clear },
      toggle: { target: "on" },
    },
  },
  on: {
    description:
      "Observer is active, highlighting committed folders and counting renders.",
    invoke: { src: observe },
    on: {
      record: { actions: record },
      reset: { actions: clear },
      toggle: { target: "off" },
    },
  },
});

export const examples = {
  off: { context: { commits: 0, folders: {}, sequence: 0 } },
  on: {
    context: {
      commits: 2,
      folders: {
        "components/app/routes/products/components/results": {
          count: 2,
          folder: "components/app/routes/products/components/results",
          lastOrder: 2,
          mounted: false,
        },
      },
      sequence: 2,
    },
  },
};
