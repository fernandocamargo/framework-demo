import { setupWorker } from "msw/browser";

import { refuse } from "./unhandled.ts";

export const start = async () => {
  const worker = setupWorker();
  await worker.start({
    onUnhandledFrame: refuse,
    quiet: true,
    serviceWorker: { url: `${import.meta.env.BASE_URL}mockServiceWorker.js` },
  });

  return worker;
};
