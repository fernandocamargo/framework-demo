import { createElement } from "react";

import OrderRow from "@/components/app/routes/orders/components/ledger/components/order";
import { CURRENCY } from "@/components/app/routes/orders/components/ledger/constants";
import type { Order } from "@/services/orders/types";
import type { Intl, Message } from "framework";

export const format = (formatNumber: Intl["formatNumber"], order: Order) => ({
  city: order.customer.address.city,
  customer: `${order.customer.firstName} ${order.customer.lastName.charAt(0)}.`,
  id: order.id,
  items: order.items,
  price: {
    text: formatNumber(order.total, { currency: CURRENCY, style: "currency" }),
    value: order.total,
  },
  region: order.customer.address.region,
});

export const create = (
  query: string,
  number: Message<"components/app/routes/orders/components/ledger/number">,
  items: Message<"components/app/routes/orders/components/ledger/items">,
  order: ReturnType<typeof format>,
) =>
  createElement(OrderRow, {
    ...order,
    itemsText: items({ count: order.items }),
    key: order.id,
    number: number({ number: order.id }),
    query,
  });
