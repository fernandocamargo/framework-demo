import { read, record } from "@/store/slices/lab/helpers/session";

import type { Attempt } from "./types.ts";

export const prepare = (
  baseUrl: string,
  random: () => number,
  { address, body, credentials, headers, method, retryCount, signal }: Attempt,
) => {
  const {
    settings: { expired, failureRate, force, latency, offline },
  } = read();

  if (offline) {
    record("fault", `${method} ${new URL(address).pathname}: offline`);
    throw new Error("The network is unreachable.");
  }

  const unauthorized =
    expired &&
    !/\/auth\/(login|logout|refresh)$/.test(new URL(address).pathname);

  const status =
    force || (random() < failureRate ? 500 : unauthorized ? 401 : 0);

  const url = new URL(status ? `${baseUrl}/http/${status}` : address);

  if (latency) url.searchParams.set("delay", String(latency));

  if (status)
    record("fault", `${method} ${new URL(address).pathname}: /http/${status}`);

  record(retryCount ? "retry" : "request", `${method} ${url.pathname}`);

  return new Request(url, {
    body: status ? undefined : body,
    credentials,
    headers,
    method: status ? "GET" : method,
    signal,
  });
};

export const receive = (request: Request, response: Response) => {
  record(
    response.ok ? "request" : "failed",
    `${request.method} ${new URL(request.url).pathname} → ${response.status}`,
  );
};

export const reject = (request: Request, error: Error) => {
  record(
    "failed",
    `${request.method} ${new URL(request.url).pathname}: ${error.name}`,
  );

  return error;
};
