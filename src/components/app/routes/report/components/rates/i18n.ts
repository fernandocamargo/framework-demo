export default {
  failed: {
    load: "The report could not be loaded. {message}",
    message: "The rates could not be read. {message}",
    retry: "Try again",
  },
  figures: {
    base: "Base currency",
    currencies: "Currencies",
    days: "Dates reported",
    gains: "Dollar gained",
    losses: "Dollar fell",
  },
  headline:
    "{kind, select, up {The dollar gained {change} against {currency}} down {The dollar fell {change} against {currency}} empty {No reference rates are available} other {US dollar reference rates}}",
  loading: "Reading exchange rates…",
  moves: "Largest moves",
  places: {
    source: "Locations from Countries",
    summary: "{count, plural, one {# listed place} other {# listed places}}",
    title: "Where currencies are listed",
    unavailable: "Currency locations are unavailable",
  },
  table: {
    caption: "USD reference rates",
    change: "Change",
    currency: "Currency",
    high: "High",
    low: "Low",
    range: "Latest rate within the observed range",
    rate: "Latest rate",
  },
  title: "Exchange rates",
};
