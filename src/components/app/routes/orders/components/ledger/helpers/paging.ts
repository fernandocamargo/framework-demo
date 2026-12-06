import { REGIONS } from "@/services/orders/constants";
import { filter, identifies } from "@/services/orders/helpers/regions";
import type { Order } from "@/services/orders/types";

export const PER_PAGE = 12;

export const summarize = (
  orders: Order[],
  region: string,
  requested: string | undefined,
) => {
  const matching = filter(orders, region);
  const pages = Math.max(1, Math.ceil(matching.length / PER_PAGE));
  const parsed = Number(requested);

  const page =
    Number.isSafeInteger(parsed) && parsed > 0 ? Math.min(parsed, pages) : 1;

  return {
    count: matching.length,
    name: REGIONS.find(identifies.bind(undefined, region))?.name ?? region,
    orders: matching.slice((page - 1) * PER_PAGE, page * PER_PAGE),
    page,
    pages,
    region,
  };
};
