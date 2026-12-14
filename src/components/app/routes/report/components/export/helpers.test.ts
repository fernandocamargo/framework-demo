import Papa from "papaparse";

import { read } from "@/components/app/routes/report/helpers/rows";
import type { Row } from "@/components/app/routes/report/types";

import { collect, encode, save } from "./helpers";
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

export const inspect = function (this: HTMLAnchorElement) {
  expect(this.isConnected).toBe(true);
  expect(this.download).toBe("report-2026-10-16.csv");
  expect(this.href).toBe("blob:report");
};

export async function verifyDownload() {
  vi.useFakeTimers();

  const createObjectURL = vi
    .fn<(blob: Blob) => string>()
    .mockReturnValue("blob:report");

  const revokeObjectURL = vi.fn<(url: string) => void>();

  vi.stubGlobal("URL", { createObjectURL, revokeObjectURL });

  const click = vi
    .spyOn(HTMLAnchorElement.prototype, "click")
    .mockImplementation(inspect);

  const saving = save(
    "2026-10-16",
    fields,
    mocks.typical.rows,
    await import("papaparse"),
  );

  expect(click).toHaveBeenCalledOnce();
  expect(createObjectURL).toHaveBeenCalledOnce();
  expect(createObjectURL.mock.calls[0]?.[0].type).toBe(
    "text/csv;charset=utf-8",
  );
  expect(document.querySelector("a[download]")).toBeNull();
  expect(revokeObjectURL).not.toHaveBeenCalled();
  await vi.runAllTimersAsync();
  await saving;
  expect(revokeObjectURL).toHaveBeenCalledExactlyOnceWith("blob:report");
}

export const restore = () => {
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
};

afterEach(restore);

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
  "a download uses the rates date and releases its object URL after the click",
  verifyDownload,
);
