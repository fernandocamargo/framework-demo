import { createElement } from "react";

import { CURRENCY } from "@/components/app/routes/orders/components/ledger/constants";
import OrderLine from "@/components/app/routes/orders/routes/:id/components/line";
import type { Line } from "@/services/orders/types";
import type { Intl, Message } from "framework";

export const format = (formatNumber: Intl["formatNumber"], line: Line) => ({
  id: line.id,
  quantity: line.quantity,
  thumbnail: line.thumbnail,
  title: line.title,
  total: formatNumber(line.total, { currency: CURRENCY, style: "currency" }),
});

export const describe = (firstName: string, lastName: string) =>
  `${firstName} ${lastName}`;

export const create = (
  quantity: Message<"components/app/routes/orders/routes/:id/components/detail/quantity">,
  line: ReturnType<typeof format>,
) =>
  createElement(OrderLine, {
    id: line.id,
    key: line.id,
    quantity: line.quantity,
    quantityText: quantity({ quantity: line.quantity }),
    thumbnail: line.thumbnail,
    title: line.title,
    total: line.total,
  });
