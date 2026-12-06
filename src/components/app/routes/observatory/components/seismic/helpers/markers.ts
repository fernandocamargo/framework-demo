import { createElement } from "react";

import type {
  Catalogue,
  Formats,
} from "@/components/app/routes/observatory/components/seismic/types";
import type { Arrival, Epicenter } from "@/services/earthquakes/types";

export const mark = (
  selected: string | undefined,
  { id, lat, lon }: Epicenter,
) =>
  createElement("span", {
    "data-selected": id === selected,
    key: id,
    style: {
      left: `${(lon + 180) / 3.6}%`,
      top: `${(90 - lat) / 1.8}%`,
    },
  });

export const list = (
  { clock, inspect, locale, number, selected }: Catalogue,
  { id, magnitude, region, time }: Epicenter,
) =>
  createElement(
    "li",
    { key: id },
    createElement(
      "button",
      {
        "aria-pressed": id === selected,
        onClick: inspect,
        type: "button",
        value: id,
      },
      createElement("strong", null, "M ", number(magnitude)),
      createElement("span", null, region.toLocaleLowerCase(locale)),
      createElement(
        "time",
        { dateTime: new Date(time).toISOString() },
        clock(time),
      ),
    ),
  );

export const read = (
  clock: Formats["clock"],
  { datetime, id, phase, sta }: Arrival,
) =>
  createElement(
    "tr",
    { key: id },
    createElement("th", { scope: "row" }, sta),
    createElement("td", null, phase),
    createElement(
      "td",
      null,
      createElement("time", { dateTime: datetime }, clock(datetime)),
    ),
  );
