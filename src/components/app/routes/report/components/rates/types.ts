import type props from "@/components/app/routes/report/components/rates/props";
import type { Intl } from "framework";

import type { summarize } from "./helpers/summary/rows";

export type Props = { description: string; rateSource: string };

export type Formats = Pick<Intl, "formatDisplayName" | "formatList" | "locale">;

export type Report = ReturnType<typeof props>;

export type Figure = {
  key: Report["figures"][number]["key"];
  text: string;
  value: number | string;
};

export type Row = ReturnType<typeof summarize>;
