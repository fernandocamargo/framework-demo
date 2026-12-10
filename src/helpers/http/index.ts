import ky, { isHTTPError } from "ky";
import type { AfterResponseHook, Hooks, KyInstance } from "ky";

import {
  read as readLab,
  record,
  restore,
} from "@/store/slices/lab/helpers/session";

import { RETRIES } from "./constants.ts";
import { prepare, receive, reject, retry } from "./lab";
import type { RequestOptions, Wire } from "./types.ts";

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

export const refuse = (error: Error): never => {
  if (isHTTPError(error))
    throw new HttpError(
      error.response.status,
      hasMessage(error.data)
        ? error.data.message
        : `The server answered ${error.response.status}.`,
    );

  throw error;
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

export const refresh = async (
  baseUrl: string,
  wire: Wire,
  lab: boolean,
  random: () => number,
  { options, request, response }: Parameters<AfterResponseHook>[0],
) => {
  if (
    response.status !== 401 ||
    /\/auth\/(login|refresh)$/.test(new URL(request.url).pathname)
  )
    return;

  if (lab) record("refresh", "refreshing the access token");

  const refreshed = await ky.post(`${baseUrl}/auth/refresh`, {
    credentials: "include",
    fetch: send.bind(undefined, wire),
    hooks: configure(baseUrl, wire, lab, false, random),
    json: lab ? { expiresInMins: readLab().settings.tokenMinutes } : {},
    retry: 0,
    signal: request.signal,
    throwHttpErrors: false,
  });

  if (!refreshed.ok) return response;

  if (lab) restore();

  return ky(request, {
    ...options,
    fetch: send.bind(undefined, wire),
    hooks: configure(baseUrl, wire, lab, false, random),
    retry: 0,
  });
};

export const configure = (
  baseUrl: string,
  wire: Wire,
  lab: boolean,
  authenticate: boolean,
  random: () => number,
): Hooks => ({
  afterResponse: [
    ...(lab ? [receive] : []),
    ...(authenticate
      ? [refresh.bind(undefined, baseUrl, wire, lab, random)]
      : []),
  ],
  beforeError: lab ? [reject] : [],
  beforeRequest: lab ? [prepare.bind(undefined, baseUrl, random)] : [],
  beforeRetry: lab ? [retry.bind(undefined, baseUrl, random)] : [],
});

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

  return url;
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

export const get =
  (client: KyInstance, baseUrl: string) =>
  async <Value>(
    path: string,
    accepts: (body: unknown) => body is Value,
    { query, signal }: RequestOptions = {},
  ) =>
    read(
      await client.get(locate(baseUrl, path, query), { signal }).catch(refuse),
      path,
      "GET",
      accepts,
    );

export const patch =
  (client: KyInstance, baseUrl: string) =>
  async <Value, Body>(
    path: string,
    changes: Body,
    accepts: (body: unknown) => body is Value,
    { signal }: RequestOptions = {},
  ) =>
    read(
      await client
        .patch(baseUrl + path, { json: changes, signal })
        .catch(refuse),
      path,
      "PATCH",
      accepts,
    );

export const remove =
  (client: KyInstance, baseUrl: string) =>
  async <Value>(
    path: string,
    accepts: (body: unknown) => body is Value,
    { signal }: RequestOptions = {},
  ) =>
    read(
      await client.delete(baseUrl + path, { signal }).catch(refuse),
      path,
      "DELETE",
      accepts,
    );

// Login and refresh responses can contain tokens. Only the browser consumes their cookies.
export const post = async <Body>(
  client: KyInstance,
  baseUrl: string,
  path: string,
  body: Body,
) => {
  await client.post(baseUrl + path, { json: body }).catch(refuse);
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
  const statuses = [429, ...Array.from({ length: 100 }, addStatus)];

  const client = ky.create({
    credentials: authenticate ? "include" : "same-origin",
    fetch: send.bind(undefined, wire),
    hooks: configure(baseUrl, wire, lab, authenticate, random),
    retry: {
      afterStatusCodes: statuses,
      delay: wait.bind(undefined, backoff),
      jitter: scatter.bind(undefined, random),
      limit: RETRIES,
      methods: ["get"],
      statusCodes: statuses,
    },
    timeout: false,
  });

  return {
    delete: remove(client, baseUrl),
    get: get(client, baseUrl),
    patch: patch(client, baseUrl),
    post: post.bind(undefined, client, baseUrl),
  };
};

export const addStatus = (_: undefined, index: number) => 500 + index;
