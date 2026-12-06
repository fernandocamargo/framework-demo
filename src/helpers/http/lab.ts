import type {
  AfterResponseHook,
  BeforeErrorHook,
  BeforeRequestHook,
  BeforeRetryHook,
} from "ky";

import { read, record } from "@/store/slices/lab/helpers/session";

export const prepare = (
  baseUrl: string,
  random: () => number,
  {
    options,
    request,
    retryCount,
  }: Parameters<BeforeRequestHook>[0] | Parameters<BeforeRetryHook>[0],
) => {
  const {
    settings: { expired, failureRate, force, latency, offline },
  } = read();

  const address = isAddress(options.context.labAddress)
    ? options.context.labAddress
    : request.url;

  options.context.labAddress = address;

  if (offline) {
    record("fault", `${options.method} ${new URL(address).pathname}: offline`);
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
    record(
      "fault",
      `${options.method} ${new URL(address).pathname}: /http/${status}`,
    );

  record(retryCount ? "retry" : "request", `${options.method} ${url.pathname}`);

  return new Request(url, {
    body: status ? undefined : options.body,
    credentials: request.credentials,
    headers: request.headers,
    method: status ? "GET" : options.method,
    signal: request.signal,
  });
};

export const receive = ({
  request,
  response,
}: Parameters<AfterResponseHook>[0]) => {
  record(
    response.ok ? "request" : "failed",
    `${request.method} ${new URL(request.url).pathname} → ${response.status}`,
  );
};

export const reject = ({ error, request }: Parameters<BeforeErrorHook>[0]) => {
  record(
    "failed",
    `${request.method} ${new URL(request.url).pathname}: ${error.name}`,
  );

  return error;
};

export const retry = (
  baseUrl: string,
  random: () => number,
  state: Parameters<BeforeRetryHook>[0],
) => {
  if (state.options.method !== "GET") throw state.error;

  return prepare(baseUrl, random, state);
};

export const isAddress = (value: unknown): value is string =>
  typeof value === "string" && URL.canParse(value);
