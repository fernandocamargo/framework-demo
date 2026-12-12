import type { Formats } from "@/components/app/routes/report/components/rates/types";
import type { Place } from "@/services/countries/types";
import { report } from "framework";
import type { Intl } from "framework";

export const recover = (cause: unknown) => {
  report(cause, {
    folder: "components/app/routes/report/components/rates",
    handled: true,
    inline: true,
    source: "countries",
    surface: "read",
  });

  return undefined;
};

export const name = (
  formatDisplayName: Intl["formatDisplayName"],
  { code, name }: Place,
) => formatDisplayName(code, { type: "region" }) ?? name;

export const compare = (locale: string, first: string, second: string) =>
  first.localeCompare(second, locale);

export const summarize = (
  places: ReadonlyMap<string, readonly Place[]> | undefined,
  { formatDisplayName, formatList, locale }: Formats,
  { code }: { code: string },
) => {
  const names = (places?.get(code) ?? []).map(
    name.bind(undefined, formatDisplayName),
  );

  names.sort(compare.bind(undefined, locale));

  return { code, count: names.length, text: formatList(names) };
};

export const hasPlaces = ({ count }: { count: number }) => count > 0;
