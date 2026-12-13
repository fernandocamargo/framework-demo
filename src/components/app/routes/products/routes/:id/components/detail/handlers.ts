import { transition } from "framework";

import { dispatchSelect } from "./helpers/gallery";

export const next =
  ({
    state: {
      events: { next: step },
    },
  }) =>
  () => {
    transition("gallery-next", step);
  };

export const previous =
  ({
    state: {
      events: { previous: step },
    },
  }) =>
  () => {
    transition("gallery-prev", step);
  };

export const select =
  ({
    state: {
      context: { index },
      send,
    },
  }) =>
  (target: number) => {
    if (target === index) return;

    transition(
      target > index ? "gallery-next" : "gallery-prev",
      dispatchSelect.bind(undefined, send, target),
    );
  };
