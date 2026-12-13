import { advance, clamp, rewind } from "./helpers/gallery";
import type { Context } from "./types";

export const description = "Browse the product's specimen pictures.";

export const context = (): Context => ({ index: 0 });

export const stepNext = ({
  context: { index },
  props: {
    images: { length },
  },
}) => ({
  index: advance(index, length),
});

export const stepPrevious = ({
  context: { index },
  props: {
    images: { length },
  },
}) => ({
  index: rewind(index, length),
});

export const choose = ({
  event: { index },
  props: {
    images: { length },
  },
}) => ({
  index: clamp(index, length),
});

export default () => ({
  browsing: {
    description: "Viewing the selected picture in the gallery.",
    on: {
      next: { actions: stepNext },
      previous: { actions: stepPrevious },
      select: { actions: choose },
    },
  },
});

export const examples = {
  browsing: { context: { index: 0 } },
};
