import { createElement } from "react";

import TradeRow from "@/components/app/routes/report/components/trades/components/trade";
import type { Props } from "@/components/app/routes/report/components/trades/components/trade/types";
import type { Trade } from "@/services/trades/types";

export const render = (
  labels: Pick<Props, "buy" | "sell">,
  { id, ...trade }: Trade,
) => createElement(TradeRow, { ...trade, ...labels, key: id });
