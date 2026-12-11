import {
  read as readLab,
  record,
  restore,
} from "@/store/slices/lab/helpers/session";

import { RETRIES } from "./constants.ts";
import { prepare, receive, reject } from "./lab";
import type {
  Attempt,
  RequestOptions,
  Transport,
  WaitState,
  Wire,
} from "./types.ts";

export class HttpError extends Error {
  override name = "HttpError";

  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
  }
}

export const hasMessage = (body: unknown): body is { message: string } =>
  body !== null &&
  typeof body === "object" &&
  "message" in body &&
  typeof body.message === "string";

export const refuseMalformed = (
  status: number,
  path: string,
  method = "GET",
): never => {
  throw new HttpError(status, `Malformed response for ${method} ${path}.`);
};

export const ignore = () => undefined;

export const isRequest = (input: RequestInfo | URL): input is Request =>
  Object.prototype.toString.call(input) === "[object Request]";

// Keep the existing string-address wire contract for REST clients and test transports.
export const send = async (
  wire: Wire,
  input: RequestInfo | URL,
  options?: RequestInit,
) => {
  const request = new Request(input, options);

  const source =
    options?.signal ?? (isRequest(input) ? input.signal : request.signal);

  source.addEventListener("abort", ignore, { once: true });

  try {
    return await wire(request.url, {
      // Firefox has no Request.body stream, but text() preserves its payload.
      body:
        request.method === "GET" || request.method === "HEAD"
          ? undefined
          : await request.text(),
      credentials: request.credentials,
      headers: Object.fromEntries(request.headers),
      method: request.method,
      signal: request.signal,
    });
  } finally {
    source.removeEventListener("abort", ignore);
    [request, input, options].forEach(ignore);
  }
};

export const wait = (backoff: number, attempt: number) =>
  backoff * 2 ** (attempt - 1);

export const scatter = (random: () => number, delay: number) =>
  delay * (0.5 + random() / 2);

export const isRetryableStatus = (status: number) =>
  status === 429 || (status >= 500 && status <= 599);

export const parseRetryAfter = (header: null | string) => {
  if (!header) return undefined;

  const trimmed = header.trim();

  if (/^\d+(?:\.\d+)?$/.test(trimmed)) return Number(trimmed) * 1000;

  const timestamp = Date.parse(trimmed);

  return Number.isNaN(timestamp)
    ? undefined
    : Math.max(0, timestamp - Date.now());
};

export const retryDelay = (
  backoff: number,
  random: () => number,
  attempt: number,
  response?: Response,
) => {
  const after = parseRetryAfter(response?.headers.get("retry-after") ?? null);

  return after === undefined ? scatter(random, wait(backoff, attempt)) : after;
};

export const toAbortError = (signal?: AbortSignal) => {
  if (signal?.reason instanceof Error) return signal.reason;

  return new DOMException("The operation was aborted.", "AbortError");
};

export const cancelWait = (
  state: WaitState,
  signal: AbortSignal,
  fail: (reason: Error) => void,
) => {
  if (state.timer !== undefined) clearTimeout(state.timer);
  fail(toAbortError(signal));
};

export const finishWait = (
  state: WaitState,
  signal: AbortSignal | undefined,
  done: () => void,
) => {
  if (signal && state.onAbort)
    signal.removeEventListener("abort", state.onAbort);
  done();
};

export const scheduleWait = (
  delay: number,
  signal: AbortSignal | undefined,
  done: () => void,
  fail: (reason: Error) => void,
) => {
  const state: WaitState = {};

  state.timer = setTimeout(
    finishWait.bind(undefined, state, signal, done),
    delay,
  );

  if (signal) {
    state.onAbort = cancelWait.bind(undefined, state, signal, fail);
    signal.addEventListener("abort", state.onAbort, { once: true });
  }
};

export const pause = (delay: number, signal?: AbortSignal) => {
  if (signal?.aborted) return Promise.reject(toAbortError(signal));

  if (delay <= 0) return Promise.resolve();

  return new Promise<void>(scheduleWait.bind(undefined, delay, signal));
};

export const buildRequest = (transport: Transport, attempt: Attempt) =>
  transport.lab
    ? prepare(transport.baseUrl, transport.random, attempt)
    : new Request(attempt.address, {
        body: attempt.body,
        credentials: attempt.credentials,
        headers: attempt.headers,
        method: attempt.method,
        signal: attempt.signal,
      });

export const toHttpError = async (response: Response) => {
  const data: unknown = await response.json().catch(ignore);

  return new HttpError(
    response.status,
    hasMessage(data) ? data.message : `The server answered ${response.status}.`,
  );
};

export const isAbort = (error: Error, signal?: AbortSignal) =>
  Boolean(signal?.aborted || error.name === "AbortError");

export const performRefresh = async (
  transport: Transport,
  signal?: AbortSignal,
) => {
  const request = buildRequest(transport, {
    address: `${transport.baseUrl}/auth/refresh`,
    body: JSON.stringify(
      transport.lab ? { expiresInMins: readLab().settings.tokenMinutes } : {},
    ),
    credentials: "include",
    headers: { "content-type": "application/json" },
    method: "POST",
    retryCount: 0,
    signal,
  });

  const response = await send(transport.wire, request);

  if (transport.lab) receive(request, response);

  return response;
};

export const execute = async (
  transport: Transport,
  attempt: Attempt,
  allowRetry: boolean,
  allowAuthenticate: boolean,
): Promise<Response> => {
  const maxRetries = allowRetry && attempt.method === "GET" ? RETRIES : 0;

  for (let retryCount = 0; ; retryCount += 1) {
    if (attempt.signal?.aborted) throw toAbortError(attempt.signal);

    const request = buildRequest(transport, { ...attempt, retryCount });
    let response: Response;

    try {
      response = await send(transport.wire, request);
    } catch (cause) {
      const error = cause instanceof Error ? cause : new Error(String(cause));

      if (retryCount < maxRetries && !isAbort(error, attempt.signal)) {
        await pause(
          retryDelay(transport.backoff, transport.random, retryCount + 1),
          attempt.signal,
        );
        continue;
      }

      if (transport.lab) reject(request, error);

      throw error;
    }

    if (transport.lab) receive(request, response);

    if (
      response.status === 401 &&
      allowAuthenticate &&
      !/\/auth\/(login|refresh)$/.test(new URL(request.url).pathname)
    ) {
      if (transport.lab) record("refresh", "refreshing the access token");

      const refreshed = await performRefresh(transport, attempt.signal);

      if (refreshed.ok) {
        if (transport.lab) restore();

        return execute(transport, attempt, false, false);
      }
    }

    if (response.ok) return response;

    if (retryCount < maxRetries && isRetryableStatus(response.status)) {
      await pause(
        retryDelay(
          transport.backoff,
          transport.random,
          retryCount + 1,
          response,
        ),
        attempt.signal,
      );
      continue;
    }

    const error = await toHttpError(response);

    if (transport.lab) reject(request, error);

    throw error;
  }
};

export const locate = (
  baseUrl: string,
  path: string,
  query: RequestOptions["query"],
) => {
  const url = new URL(baseUrl + path);

  for (const [key, value] of Object.entries(query ?? {})) {
    if (value !== undefined && value !== "")
      url.searchParams.set(key, String(value));
  }

  return url.toString();
};

export const read = async <Value>(
  response: Response,
  path: string,
  method: string,
  accepts: (body: unknown) => body is Value,
) => {
  const body: unknown = await response
    .json()
    .catch(refuseMalformed.bind(undefined, response.status, path, method));

  if (!accepts(body))
    throw new HttpError(
      response.status,
      `Unexpected response for ${method} ${path}.`,
    );

  return body;
};

export const credentialsOf = (authenticate: boolean): RequestCredentials =>
  authenticate ? "include" : "same-origin";

export const get =
  (transport: Transport) =>
  async <Value>(
    path: string,
    accepts: (body: unknown) => body is Value,
    { query, signal }: RequestOptions = {},
  ) =>
    read(
      await execute(
        transport,
        {
          address: locate(transport.baseUrl, path, query),
          credentials: credentialsOf(transport.authenticate),
          method: "GET",
          retryCount: 0,
          signal,
        },
        true,
        transport.authenticate,
      ),
      path,
      "GET",
      accepts,
    );

export const patch =
  (transport: Transport) =>
  async <Value, Body>(
    path: string,
    changes: Body,
    accepts: (body: unknown) => body is Value,
    { signal }: RequestOptions = {},
  ) =>
    read(
      await execute(
        transport,
        {
          address: transport.baseUrl + path,
          body: JSON.stringify(changes),
          credentials: credentialsOf(transport.authenticate),
          headers: { "content-type": "application/json" },
          method: "PATCH",
          retryCount: 0,
          signal,
        },
        false,
        transport.authenticate,
      ),
      path,
      "PATCH",
      accepts,
    );

export const remove =
  (transport: Transport) =>
  async <Value>(
    path: string,
    accepts: (body: unknown) => body is Value,
    { signal }: RequestOptions = {},
  ) =>
    read(
      await execute(
        transport,
        {
          address: transport.baseUrl + path,
          credentials: credentialsOf(transport.authenticate),
          method: "DELETE",
          retryCount: 0,
          signal,
        },
        false,
        transport.authenticate,
      ),
      path,
      "DELETE",
      accepts,
    );

// Login and refresh responses can contain tokens. Only the browser consumes their cookies.
export const post = async <Body>(
  transport: Transport,
  path: string,
  body: Body,
) => {
  await execute(
    transport,
    {
      address: transport.baseUrl + path,
      body: JSON.stringify(body),
      credentials: credentialsOf(transport.authenticate),
      headers: { "content-type": "application/json" },
      method: "POST",
      retryCount: 0,
    },
    false,
    transport.authenticate,
  );
};

export const createHttp = ({
  authenticate = false,
  backoff = 400,
  baseUrl,
  lab = false,
  random = Math.random,
  wire,
}: {
  authenticate?: boolean;
  backoff?: number;
  baseUrl: string;
  lab?: boolean;
  random?: () => number;
  wire: Wire;
}) => {
  const transport: Transport = {
    authenticate,
    backoff,
    baseUrl,
    lab,
    random,
    wire,
  };

  return {
    delete: remove(transport),
    get: get(transport),
    patch: patch(transport),
    post: post.bind(undefined, transport),
  };
};
