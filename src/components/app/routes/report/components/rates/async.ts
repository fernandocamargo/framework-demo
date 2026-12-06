import { recover } from "./helpers/places";

export default async ({
  services: {
    countries: { byCurrency },
    exchangeRates: { weekly },
  },
}) => {
  const [rates, places] = await Promise.all([
    weekly(),
    byCurrency().catch(recover),
  ]);

  return { places, rates };
};
