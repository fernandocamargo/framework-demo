import { expand } from "./helpers/rates.ts";

export const history = [
  {
    date: "2026-10-12",
    quotes: {
      AUD: 1.52,
      BRL: 5.25,
      CAD: 1.37,
      CHF: 0.82,
      EUR: 0.86,
      GBP: 0.75,
      JPY: 150.4,
    },
  },
  {
    date: "2026-10-14",
    quotes: {
      AUD: 1.53,
      BRL: 5.18,
      CAD: 1.37,
      CHF: 0.81,
      EUR: 0.87,
      GBP: 0.75,
      JPY: 151.6,
    },
  },
  {
    date: "2026-10-16",
    quotes: {
      AUD: 1.54,
      BRL: 5.04,
      CAD: 1.38,
      CHF: 0.81,
      EUR: 0.875,
      GBP: 0.76,
      JPY: 152.7,
    },
  },
];

export const rates = history.flatMap(expand);
