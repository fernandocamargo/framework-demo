import type { To } from "react-router";

import type { Tally } from "@/services/orders/types";

export type Props = Tally & {
  current: boolean;
  href: To;
  label: string;
  max: number;
};
