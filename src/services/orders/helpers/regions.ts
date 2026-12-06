import { REGIONS, UNKNOWN } from "@/services/orders/constants";
import type { Order, Region, Tally } from "@/services/orders/types";

export const matches = (code: string, order: Order) =>
  order.customer.address.region === code;

export const identifies = (code: string, region: Region) =>
  region.code === code;

export const isUnknown = (order: Order) =>
  !REGIONS.some(identifies.bind(undefined, order.customer.address.region));

export const add = (value: number, order: Order) =>
  Math.round((value + order.total) * 100) / 100;

export const summarize = (
  orders: Order[],
  region: Omit<Tally, "orders" | "value">,
): Tally => {
  const found = orders.filter(matches.bind(undefined, region.code));

  return { ...region, orders: found.length, value: found.reduce(add, 0) };
};

/** Every known state stays present, including states without orders. */
export const tally = (orders: Order[]): Tally[] => {
  const known = REGIONS.map(summarize.bind(undefined, orders));
  const unknown = orders.filter(isUnknown);

  return unknown.length
    ? [
        ...known,
        {
          code: UNKNOWN,
          lat: null,
          lng: null,
          name: "Unknown",
          orders: unknown.length,
          value: unknown.reduce(add, 0),
        },
      ]
    : known;
};

export const filter = (orders: Order[], code: string): Order[] =>
  code === "" ? orders : orders.filter(matches.bind(undefined, code));
