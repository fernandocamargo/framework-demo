import { save } from "./helpers";

export const download =
  ({
    date,
    i18n: {
      columns: { change, code, high, low, name, rate },
    },
    rows,
  }) =>
  () =>
    import("papaparse").then(
      save.bind(undefined, date, [code, name, rate, change, low, high], rows),
    );
