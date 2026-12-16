import Papa from "papaparse";

import { read } from "@/components/app/routes/report/helpers/rows";
import type { Row } from "@/components/app/routes/report/types";

import { collect, encode, writeCsv } from "./helpers";
import mocks from "./mocks";

export const fields = ["Code", "Name", "Latest rate", "Change", "Low", "High"];

export const create = (name: string): Row => ({
  change: -0.04,
  code: "BRL",
  high: 5.25,
  low: 5.04,
  name,
  rate: 5.04,
});

export function verifyText() {
  const rows = ['Real, "Brasil" — 日本\r\nEuro', "=SUM(A1)"].map(create);
  const contents = encode(Papa.unparse, fields, rows);
  const parsed = Papa.parse<string[]>(contents);

  expect(parsed.errors).toEqual([]);
  expect(parsed.data).toEqual([
    fields,
    ["BRL", 'Real, "Brasil" — 日本\r\nEuro', "5.04", "-0.04", "5.04", "5.25"],
    ["BRL", "'=SUM(A1)", "5.04", "-0.04", "5.04", "5.25"],
  ]);
  expect(contents).toContain('"Real, ""Brasil"" — 日本\r\nEuro"');
  expect(contents).toContain('"\'=SUM(A1)"');
}

export function verifyFormulae() {
  for (const name of [
    "=SUM(A1)",
    "+1",
    "-1",
    "@SUM(A1)",
    "\ttext",
    "\rtext",
    "\ntext",
    "＝SUM(A1)",
    "＋1",
    "－1",
    "＠SUM(A1)",
    "  =SUM(A1)",
    " \t＝1",
    '=HYPERLINK("https://example.test/a,b","日本")',
  ]) {
    const contents = encode(Papa.unparse, fields, [create(name)]);
    const parsed = Papa.parse<string[]>(contents);

    expect(parsed.errors).toEqual([]);
    expect(parsed.data[1]?.[1]).toBe(`'${name}`);
    expect(parsed.data[1]?.[3]).toBe("-0.04");
  }
}

export function verifyRows() {
  const row = read({
    change: { text: "−4%", value: -0.04 },
    code: "BRL",
    high: { text: "5,2500", value: 5.25 },
    low: { text: "5,0400", value: 5.04 },
    name: "Real brasileiro",
    rate: { text: "5,0400", value: 5.04 },
  });

  expect(collect(row)).toEqual([
    "BRL",
    "Real brasileiro",
    5.04,
    -0.04,
    5.04,
    5.25,
  ]);
  expect(
    Papa.parse<string[]>(encode(Papa.unparse, fields, []), {
      skipEmptyLines: true,
    }).data,
  ).toEqual([fields]);
}

export async function verifyDownload() {
  const saveText = vi
    .fn<
      (filename: string, content: string, mimeType: string) => Promise<void>
    >()
    .mockResolvedValue();

  const papa = await import("papaparse");

  await writeCsv(saveText, "2026-10-16", fields, mocks.typical.rows, papa);

  expect(saveText).toHaveBeenCalledExactlyOnceWith(
    "report-2026-10-16.csv",
    encode(papa.default.unparse, fields, mocks.typical.rows),
    "text/csv;charset=utf-8",
  );
}

test(
  "CSV preserves commas, quotes, Unicode and line breaks and protects formula text",
  verifyText,
);

test(
  "CSV protects whitespace and full-width formula triggers without changing numbers",
  verifyFormulae,
);

test(
  "CSV uses the displayed rows' raw numbers and supports an empty result",
  verifyRows,
);

test(
  "a download uses the rates date and delegates encoded CSV to the download service",
  verifyDownload,
);
