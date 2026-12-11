import type Papa from "papaparse";

import type { Row } from "@/components/app/routes/report/components/export/types";
import type props from "@/components/app/routes/report/components/rates/props";

export const read = ({
  change: { value: change },
  code,
  high: { value: high },
  low: { value: low },
  name,
  rate: { value: rate },
}: ReturnType<typeof props>["rows"][number]): Row => ({
  change,
  code,
  high,
  low,
  name,
  rate,
});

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

export const delay = (resolve: () => void) => setTimeout(resolve, 0);

export const waitTick = () => new Promise<void>(delay);

export const save = async (
  date: string,
  fields: string[],
  rows: readonly Row[],
  { default: { unparse } }: { default: typeof Papa },
) => {
  const contents = encode(unparse, fields, rows);

  const url = URL.createObjectURL(
    new Blob([contents], { type: "text/csv;charset=utf-8" }),
  );

  const link = document.createElement("a");

  link.href = url;
  link.download = `report-${date}.csv`;
  document.body.append(link);

  try {
    link.click();
    link.remove();
    await waitTick();
  } finally {
    link.remove();
    URL.revokeObjectURL(url);
  }
};
