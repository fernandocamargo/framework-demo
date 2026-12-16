import type Papa from "papaparse";

import type { Row } from "@/components/app/routes/report/types";

export const collect = ({ change, code, high, low, name, rate }: Row) => [
  code,
  name,
  rate,
  change,
  low,
  high,
];

export const encode = (
  unparse: typeof Papa.unparse,
  fields: string[],
  rows: readonly Row[],
) =>
  unparse(
    { data: rows.map(collect), fields },
    { escapeFormulae: /^\s*[=+\-@\t\r\n＝＋－＠]/u, quotes: true },
  );

export const writeCsv = (
  saveText: (
    filename: string,
    content: string,
    mimeType: string,
  ) => Promise<void>,
  date: string,
  fields: string[],
  rows: readonly Row[],
  { default: { unparse } }: { default: typeof Papa },
) =>
  saveText(
    `report-${date}.csv`,
    encode(unparse, fields, rows),
    "text/csv;charset=utf-8",
  );
