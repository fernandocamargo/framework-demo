# Record a showcase product search

This proof of concept turns a Chrome DevTools recording of the showcase's Products search into a reviewed Playwright test. The app supplies semantic action IDs for search and Apply. Replay asks the showcase for the live controls registered under those IDs and interacts with them in the browser.

## Record

Start the showcase locally from the repository root.

```sh
npm ci
VITE_RECORDER_POC=1 npm run dev -- --host localhost --port 5181 --strictPort
```

1. In `chrome://extensions`, enable Developer mode and load `tools/recorder/extension` as an unpacked extension.
2. Visit `http://localhost:5181/products` and sign in with the showcase's demo account before recording.
3. Open DevTools **Recorder**. Start creating a recording and enter `data-flow-id` in **Selector attribute**. Keep **CSS** enabled. [Chrome Recorder selector settings](https://developer.chrome.com/docs/devtools/recorder/reference#understand-selectors)
4. Start the recording. Type `lamp` in **Search products**, click **Apply filters**, and stop recording.
5. Choose the **Product search** exporter. Open **Extension options**, load the exported draft, and choose a fixture query and the expected result. Save the approved JSON.

## Generate and replay

Stop the dev server so Playwright can start its own fixture build on port 5181. The fixture uses the same showcase routes and controls as the app.

```sh
npx playwright install chromium
node tools/recorder/generate.mjs ~/Downloads/approved.json e2e/recorded-search.spec.ts
npm run e2e -- --project=chromium recorded-search.spec.ts
```

To run the checked-in replay example, use `npm run e2e -- --project=chromium recorder.spec.ts`.

`showcase-product-search@1` identifies the approved contract. The draft keeps the two action IDs. The reviewer supplies the query and expected outcome using fixture aliases. The export discards raw selectors, DOM paths, URLs, and typed values. The test resolves live action and status elements and checks the visible search summary. The registry runs in explicitly enabled loopback builds.
