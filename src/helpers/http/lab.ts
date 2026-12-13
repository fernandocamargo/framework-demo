import type {
  AfterResponseHook,
  BeforeErrorHook,
  BeforeRequestHook,
  BeforeRetryHook,
} from "ky";

import { read } from "@/store/slices/lab/helpers/session";
import { emitActivity } from "framework";

export const requestCounter = { value: 0 };

export const isAddress = (value: unknown): value is string =>
  typeof value === "string" && URL.canParse(value);

export const isText = (value: unknown): value is string =>
  typeof value === "string" && value.length > 0;

export const idOf = (
  context: Parameters<BeforeRequestHook>[0]["options"]["context"],
) => {
  if (isText(context.activityId)) return context.activityId;

  const created = `http-${++requestCounter.value}`;
  context.activityId = created;

  return created;
};

export const start = ({
  options,
  request,
  retryCount,
}: Parameters<BeforeRequestHook>[0] | Parameters<BeforeRetryHook>[0]) => {
  const path = new URL(request.url).pathname;

  emitActivity({
    attempt: retryCount + 1,
    id: idOf(options.context),
    kind: retryCount ? "retry" : "request",
    method: request.method,
    path,
    status: retryCount ? "retrying" : "pending",
    text: `${request.method} ${path}`,
  });
};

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
  const activityId = idOf(options.context);
  const originalPath = new URL(address).pathname;

  if (offline) {
    emitActivity({
      id: activityId,
      kind: "fault",
      method: options.method,
      path: originalPath,
      status: "failed",
      text: `${options.method} ${originalPath}: offline`,
    });
    throw new Error("The network is unreachable.");
  }

  const unauthorized =
    expired && !/\/auth\/(login|logout|refresh)$/.test(originalPath);

  const status =
    force || (random() < failureRate ? 500 : unauthorized ? 401 : 0);

  const url = new URL(status ? `${baseUrl}/http/${status}` : address);

  if (latency) url.searchParams.set("delay", String(latency));

  if (status)
    emitActivity({
      id: `${activityId}:fault:${retryCount}`,
      kind: "fault",
      method: options.method,
      path: originalPath,
      status: "failed",
      statusCode: status,
      text: `${options.method} ${originalPath}: /http/${status}`,
    });

  emitActivity({
    attempt: retryCount + 1,
    id: activityId,
    kind: retryCount ? "retry" : "request",
    method: options.method,
    path: url.pathname,
    status: retryCount ? "retrying" : "pending",
    text: `${options.method} ${url.pathname}`,
  });

  return new Request(url, {
    body: status ? undefined : options.body,
    credentials: request.credentials,
    headers: request.headers,
    method: status ? "GET" : options.method,
    signal: request.signal,
  });
};

export const receive = ({
  options,
  request,
  response,
}: Parameters<AfterResponseHook>[0]) => {
  const path = new URL(request.url).pathname;

  emitActivity({
    id: idOf(options.context),
    kind: "request",
    method: request.method,
    path,
    status: response.ok ? "settled" : "failed",
    statusCode: response.status,
    text: `${request.method} ${path} → ${response.status}`,
  });
};

export const reject = ({
  error,
  options,
  request,
}: Parameters<BeforeErrorHook>[0]) => {
  const path = new URL(request.url).pathname;

  emitActivity({
    error,
    id: idOf(options.context),
    kind: "request",
    method: request.method,
    path,
    status: "failed",
    text: `${request.method} ${path}: ${error.name}`,
  });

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
