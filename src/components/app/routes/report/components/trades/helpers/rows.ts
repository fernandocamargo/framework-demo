import { createElement } from "react";

import TradeRow from "@/components/app/routes/report/components/trades/components/trade";
import type { Props } from "@/components/app/routes/report/components/trades/components/trade/types";
import type { Trade } from "@/services/trades/types";

// Keep the live table's row slots still when newer trades arrive.
export const render = (
  labels: Pick<Props, "buy" | "sell">,
  { id: _id, ...trade }: Trade,
  key: number,
) => createElement(TradeRow, { ...trade, ...labels, key });
