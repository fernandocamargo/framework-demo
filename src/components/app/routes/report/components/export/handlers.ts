import { writeCsv } from "./helpers";

export const download =
  ({
    async: { saveText },
    date,
    i18n: {
      columns: { change, code, high, low, name, rate },
    },
    rows,
  }) =>
  () =>
    import("papaparse").then(
      writeCsv.bind(
        undefined,
        saveText,
        date,
        [code, name, rate, change, low, high],
        rows,
      ),
    );
