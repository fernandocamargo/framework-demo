import { createElement } from "react";

import Tile from "@/components/app/routes/orders/components/regions/components/tile";
import { change } from "@/components/app/routes/orders/helpers/search";
import type { Tally } from "@/services/orders/types";
import type { Message } from "framework";

export const read = ({ orders }: Tally) => orders;

export const create = (
  query: string,
  region: string | undefined,
  max: number,
  describe: Message<"components/app/routes/orders/components/regions/tile">,
  tally: Tally,
) => {
  const current = region === tally.code;

  return createElement(Tile, {
    ...tally,
    current,
    href: change(query, "region", current ? "" : tally.code),
    key: tally.code,
    label: describe({ count: tally.orders, name: tally.name }),
    max,
  });
};
