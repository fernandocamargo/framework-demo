export default {
  empty: {},
  typical: {},
  unavailable: {},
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
