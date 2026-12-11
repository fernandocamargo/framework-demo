import { describe } from "@/components/app/routes/products/routes/:id/routes/edit/helpers/values";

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
import type { Context } from "./types";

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

export const hasQueue = ({ context: { queue } }) => hasQueueValue(queue);

export const canRetry = ({
  acl: { allowed },
  context: { results, values },
  props: { priceChange },
}) => permitsValue(values, allowed, priceChange) && hasFailuresValue(results);

export const hasSelection = ({
  props: {
    forms: {
      change: { control },
    },
  },
}) => hasSelectionValue(control);

export const isLarge = ({ context: { values }, flags: { largeChangeAt } }) =>
  exceedsValue(values, largeChangeAt);

export const isAllowed = ({
  acl: { allowed },
  context: { values },
  props: { priceChange },
}) => permitsValue(values, allowed, priceChange);

export const isValid = ({ context: { items }, event: { values } }) =>
  canPreviewValue(items, values);

export const rememberProblem = ({
  props: {
    forms: {
      change: { control },
    },
  },
}) => ({ problem: diagnoseFormValue(control) });

export const rememberRule = ({ event: { values } }) => ({
  problem: null,
  values,
});

export const remember = ({
  event,
  props: {
    forms: {
      change: { control },
    },
  },
}) => selectAllValue(control, event);

export const rememberError = ({ event: { error } }) => ({
  error: describe(error),
  items: [],
});

export const prepare = ({ context: { items, values } }) =>
  prepareValue(items, values);

export const retry = ({ context: { items, results } }) =>
  retryValue(items, results);

export const rememberSaved = ({ context }) => recordValue(context, null);

export const rememberFailed = ({ context, event: { error } }) =>
  recordValue(context, describe(error));

export const read = ({
  event,
  props: {
    forms: {
      change: { control },
    },
  },
}) => readValue(control, event);

export const write = ({ context }) => writeValue(context);

export const close = ({ props: { navigate, query } }) => {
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
