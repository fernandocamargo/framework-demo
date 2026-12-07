// The panel's English messages. Translations live in i18n/<locale>.json.
export default {
  back: "Back",
  close: "Close the tour",
  cookiesBlocked:
    "Sign-in cookies are unavailable. Allow cookies for the API, then try again.",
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
      text: "The list is now sorted by price, highest first, and the address says so. A link to this list carries the same filters.",
      title: "The address holds the filters",
    },
    failing: {
      text: "The catalogue says it could not be read, and offers to try again in its place.",
      title: "Failures show a message",
    },
    finished: {
      text: "Finish closes the tour, tidies the lab, and puts back the skin and the language you started with.",
      title: "That is the tour",
    },
    flag: {
      text: "The stock count is on for everyone, so each row has a stepper with one less and one more in stock. Try those two buttons.",
      title: "A flag is served to everyone",
    },
    healed: {
      text: "The network is healthy again, and the catalogue shows its rows.",
      title: "The server answers again",
    },
    language: {
      text: "The page and this tour now speak Brazilian Portuguese. Preferences shows your current language and skin. The session keeps both when you reload.",
      title: "The language changes in place",
    },
    person: {
      text: "Emily, an admin, is signed in. Her name is in the header, and the rows offer the actions an admin may take.",
      title: "An admin signs in",
    },
    product: {
      text: "The address names one product, and its dialog opens over the list. Its reviews are read on their own.",
      title: "A product opens over the list",
    },
    skin: {
      text: "The broadsheet skin gives the headings, panels, and network lab a newspaper style. Open Preferences in the footer to see the selected skin. On a phone, open More first.",
      title: "The same page, another skin",
    },
    slow: {
      text: "Every request now waits 1.5 seconds. Watch the catalogue while its second page loads.",
      title: "Slow answers delay the page",
    },
  },
  title: "Guided tour",
};
