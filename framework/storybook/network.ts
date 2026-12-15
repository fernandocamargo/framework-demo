import { http, HttpResponse } from "msw";
import { setupWorker } from "msw/browser";

import { refuse } from "./unhandled.ts";

export const blockExternal = ({ request }: { request: Request }) => {
  const target = new URL(request.url);

  if (target.origin === globalThis.location?.origin) return;

  return HttpResponse.error();
};

export const start = async () => {
  const worker = setupWorker(http.all("*", blockExternal));

  await worker.start({
    onUnhandledFrame: refuse,
    quiet: true,
    serviceWorker: { url: `${import.meta.env.BASE_URL}mockServiceWorker.js` },
  });

  return worker;
};
