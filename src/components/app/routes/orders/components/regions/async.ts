import { tally } from "@/services/orders/helpers/regions";

export default async ({
  services: {
    orders: { list },
  },
  signal,
}) => tally(await list(signal));
