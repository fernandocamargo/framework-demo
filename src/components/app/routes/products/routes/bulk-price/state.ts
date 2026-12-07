import type { NavigateFunction } from "react-router";

import { describe } from "@/components/app/routes/products/routes/:id/routes/edit/helpers/values";
import type { StateEvent } from "framework";

import {
  canPreview as canPreviewValue,
  diagnoseForm as diagnoseFormValue,
  exceeds as exceedsValue,
  hasFailures as hasFailuresValue,
  hasQueue as hasQueueValue,
  hasSelection as hasSelectionValue,
  permits as permitsValue,
  prepare as prepareValue,
  read as readValue,
  record as recordValue,
  retry as retryValue,
  selectAll as selectAllValue,
  write as writeValue,
} from "./helpers/flow";
import type { Approval, Context, Events, Form } from "./types";

export const description =
  "Choose products, preview a price rule, confirm large changes, and retry failed saves.";

export const context = (): Context => ({
  error: "",
  items: [],
  problem: null,
  queue: [],
  results: [],
  values: { category: "", direction: "decrease", percent: 10, selected: [] },
});

export const hasQueue = ({ context: { queue } }: { context: Context }) =>
  hasQueueValue(queue);

export const canRetry = ({
  context: { results, values },
  event: { allowed, priceChange },
}: {
  context: Context;
  event: Partial<Approval> & StateEvent;
}) => permitsValue(values, allowed, priceChange) && hasFailuresValue(results);

export const hasSelection = ({
  props: {
    forms: {
      change: {
        fields: {
          selected: { form },
        },
      },
    },
  },
}: {
  props: { forms: { change: { fields: { selected: { form: Form } } } } };
}) => hasSelectionValue(form);

export const isLarge = ({
  context: { values },
  event: { largeChangeAt },
}: {
  context: Context;
  event: Partial<Events["apply"]> & StateEvent;
}) => exceedsValue(values, largeChangeAt);

export const isAllowed = ({
  context: { values },
  event: { allowed, priceChange },
}: {
  context: Context;
  event: Partial<Approval> & StateEvent;
}) => permitsValue(values, allowed, priceChange);

export const isValid = ({
  context: { items },
  event: { values },
}: {
  context: Context;
  event: Partial<Events["preview"]> & StateEvent;
}) => canPreviewValue(items, values);

export const rememberProblem = ({
  props: {
    forms: {
      change: {
        fields: {
          percent: { form },
        },
      },
    },
  },
}: {
  props: { forms: { change: { fields: { percent: { form: Form } } } } };
}): Pick<Context, "problem"> => ({ problem: diagnoseFormValue(form) });

export const rememberRule = ({
  event: { values },
}: {
  event: Partial<Events["preview"]> & StateEvent;
}): Pick<Context, "problem" | "values"> => {
  if (!values) throw new Error("Missing validated price rule.");

  return { problem: null, values };
};

export const remember = ({
  event,
  props: {
    forms: {
      change: {
        fields: {
          selected: { form },
        },
      },
    },
  },
}: {
  event: StateEvent;
  props: { forms: { change: { fields: { selected: { form: Form } } } } };
}) => selectAllValue(form, event);

export const rememberError = ({ event: { error } }: { event: StateEvent }) => ({
  error: describe(error),
  items: [],
});

export const prepare = ({ context: { items, values } }: { context: Context }) =>
  prepareValue(items, values);

export const retry = ({ context: { items, results } }: { context: Context }) =>
  retryValue(items, results);

export const rememberSaved = ({ context }: { context: Context }) =>
  recordValue(context, null);

export const rememberFailed = ({
  context,
  event: { error },
}: {
  context: Context;
  event: StateEvent;
}) => recordValue(context, describe(error));

export const read = ({
  event: { category },
  props: {
    forms: {
      change: {
        fields: {
          selected: { form },
        },
      },
    },
  },
}: {
  event: Partial<Events["category"]> & StateEvent;
  props: { forms: { change: { fields: { selected: { form: Form } } } } };
}) => readValue(form, category);

export const write = ({ context }: { context: Context }) => writeValue(context);

export const close = ({
  props: { navigate, query },
}: {
  props: { navigate: NavigateFunction; query: string };
}) => {
  void navigate(
    { pathname: "/products", search: query },
    { flushSync: true, preventScrollReset: true, viewTransition: true },
  );

  return undefined;
};

export default ({ async: { read: load, save } }) => ({
  loadingProducts: {
    description: "Read the selected category's first page.",
    invoke: {
      input: read,
      onDone: { actions: remember, target: "choosing" },
      onError: { actions: rememberError, target: "choosing" },
      src: load,
    },
    on: { close: { actions: close } },
  },
  choosing: {
    description: "Choose products.",
    on: {
      category: "loadingProducts",
      close: { actions: close },
      next: { guard: hasSelection, target: "settingRule" },
      retry: "loadingProducts",
    },
  },
  settingRule: {
    description: "Set the price rule.",
    on: {
      back: "choosing",
      close: { actions: close },
      invalid: { actions: rememberProblem },
      preview: { actions: rememberRule, guard: isValid, target: "previewing" },
    },
  },
  previewing: {
    description: "Compare old and new prices.",
    on: {
      apply: [{ guard: isAllowed, target: "checking" }],
      back: "settingRule",
      close: { actions: close },
    },
  },
  checking: {
    always: [
      { guard: isLarge, target: "confirmingLargeChange" },
      { actions: prepare, target: "applying" },
    ],
  },
  confirmingLargeChange: {
    description: "Confirm a change above the flag limit again.",
    on: {
      back: "previewing",
      close: "previewing",
      confirm: { actions: prepare, guard: isAllowed, target: "applying" },
    },
  },
  applying: {
    description: "Save one product and keep each result.",
    invoke: {
      input: write,
      onDone: { actions: rememberSaved, target: "advancing" },
      onError: { actions: rememberFailed, target: "advancing" },
      src: save,
    },
  },
  advancing: {
    always: [{ guard: hasQueue, target: "applying" }, { target: "summary" }],
  },
  summary: {
    description: "Show results and retry only failed products.",
    on: {
      close: { actions: close },
      retryFailed: { actions: retry, guard: canRetry, target: "applying" },
    },
  },
});

export const chosen = {
  category: "",
  direction: "increase" as const,
  percent: 15,
  selected: ["1", "2"],
};

export const sample = {
  items: [
    { category: "lighting", id: 1, price: 30, stock: 0, title: "Lamp A" },
    { category: "lighting", id: 2, price: 50, stock: 4, title: "Lamp B" },
  ],
  values: chosen,
};

export const examples = {
  applying: { context: { ...sample, queue: sample.items } },
  choosing: { context: sample },
  confirmingLargeChange: {
    context: { ...sample, values: { ...chosen, percent: 60 } },
  },
  previewing: { context: sample },
  settingRule: { context: sample },
  summary: {
    context: {
      ...sample,
      results: [
        { error: "Save refused.", from: 30, id: 1, title: "Lamp A", to: 34.5 },
      ],
    },
  },
};
