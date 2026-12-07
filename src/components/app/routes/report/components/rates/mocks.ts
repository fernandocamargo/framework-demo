export default {
  empty: {
    description: "USD reference rates over the past 7 calendar days.",
    rateSource: "Rates from Frankfurter",
  },
  typical: {
    description: "USD reference rates over the past 7 calendar days.",
    rateSource: "Rates from Frankfurter",
  },
  unavailable: {
    description: "USD reference rates over the past 7 calendar days.",
    rateSource: "Rates from Frankfurter",
  },
};

export const routes = {
  empty: { data: { places: undefined, rates: [] } },
  unavailable: {
    data: {
      places: undefined,
      rates: [{ base: "USD", date: "2026-10-16", quote: "EUR", rate: 0.874 }],
    },
  },
};
