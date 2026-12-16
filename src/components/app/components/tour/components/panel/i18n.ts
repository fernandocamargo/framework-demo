// The panel's English messages. Translations live in i18n/<locale>.json.
export default {
  back: "Back",
  close: "Close the tour",
  cookiesBlocked:
    "Sign-in cookies are unavailable. Allow cookies for the API, then try again.",
  errorText:
    "Network faults are cleared, and the tour attempted to sign in Emily as admin. Resolve the sign-in refusal below, or continue through the tour.",
  failed: "Could not sign in: {message}",
  finish: "Finish",
  keys: { back: "Previous step", next: "Next step" },
  next: "Next",
  progress: "Step {index, number} of {count, number}",
  refused: "Sign-in was refused. Try again.",
  remote:
    "The flags provider could not change the stock count. Its current setting stays in place.",
  steps: {
    address: {
      text: "The list is sorted by price, highest first, and the URL carries the sort. Share the link and anyone opens the exact same filtered view.",
      title: "The address holds the filters",
    },
    failing: {
      text: "Requests now return status 500. An isolated error boundary catches page three and offers an in-place retry without taking down the shell.",
      title: "Failures show a message",
    },
    flag: {
      text: "OpenFeature turns stockCount on for everyone, adding +1 and −1 stock steppers to each row. Try those two controls.",
      title: "A flag is served to everyone",
    },
    language: {
      text: "The page and this tour now speak Brazilian Portuguese, kept in session preferences. Finish closes the tour, clears the lab, and restores your starting skin and language.",
      title: "The language changes in place",
    },
    monolith: {
      text: "Monolith switches /report to a cockpit and live tape rail via render/skins/monolith.tsx, driven by figma/sds taxonomy, W3C DTCG tokens, and Figma Code Connect — without touching statecharts, async, or access.",
      title: "Skins can reshape layout too",
    },
    person: {
      text: "Network faults clear and Emily signs in with the admin account. Her name appears in the header, and admin actions unlock on every row.",
      title: "An admin signs in",
    },
    product: {
      text: "The URL opens a product in a route-backed dialog over the list. Its reviews load on their own without shifting the sheet.",
      title: "A product opens over the list",
    },
    report: {
      text: "A live Kraken BTC/USD WebSocket tape streams beside USD reference rates and CSV export, all with zero layout shift.",
      title: "Live trades and rates stay still",
    },
    skin: {
      text: "The atelier skin brings stone surfaces, serif headings, and a floating dock — zero changes to statecharts or logic.",
      title: "The same page, another skin",
    },
    slow: {
      text: "Every request now waits 1.5 seconds while page two loads. Non-shifting interim placeholders hold the rows as the lab counts the active fault.",
      title: "Slow answers delay the page",
    },
  },
  title: "Guided tour",
};
