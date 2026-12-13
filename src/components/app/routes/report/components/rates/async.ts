import { recover } from "./helpers/places";
import { ignore, Table } from "./helpers/table";

export default async ({
  services: {
    countries: { byCurrency },
    exchangeRates: { weekly },
  },
}) => {
  const [rates, places] = await Promise.all([
    weekly(),
    byCurrency().catch(recover),
    Table.preload().catch(ignore),
  ]);

  return { places, rates };
};
