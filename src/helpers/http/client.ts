import ky, { isHTTPError } from "ky";
import type {
  AfterResponseHook,
  BeforeRequestHook,
  BeforeRetryHook,
  Hooks,
  KyInstance,
} from "ky";

import { read as readLab, restore } from "@/store/slices/lab/helpers/session";
import { emitActivity } from "framework";

import { RETRIES } from "./constants.ts";
import { HttpError } from "./error";
import { prepare, receive, reject, retry, start } from "./lab";
import type {
  ClientOptions,
  HttpClient,
  RefreshBody,
  RequestOptions,
  TokenHolder,
  TokenPair,
  Wire,
} from "./types.ts";
import { send } from "./wire";

export const AUTH_ENDPOINT = /\/auth\/(login|logout|refresh)$/;

export const hasMessage = (body: unknown): body is { message: string } =>
  body !== null &&
  typeof body === "object" &&
  "message" in body &&
  typeof body.message === "string";

export const pathnameOf = (address: string) => {
  try {
    return new URL(address).pathname;
  } catch {
    return address;
  }
};

export const refuseMalformed = (
  status: number,
  path: string,
  method = "GET",
  cause?: unknown,
): never => {
  throw new HttpError(status, `Malformed response for ${method} ${path}.`, {
    cause,
    method,
    path,
  });
};

export const refuse = (error: Error): never => {
  if (isHTTPError(error))
    throw new HttpError(
      error.response.status,
      hasMessage(error.data)
        ? error.data.message
        : `The server answered ${error.response.status}.`,
      {
        cause: error,
        method: error.request.method,
        path: pathnameOf(error.request.url),
      },
    );

  throw error;
};

export const wait = (backoff: number, attempt: number) =>
  backoff * 2 ** (attempt - 1);

export const scatter = (random: () => number, delay: number) =>
  delay * (0.5 + random() / 2);

export const isCrossOrigin = (baseUrl: string) =>
  globalThis.location?.origin !== undefined &&
  new URL(baseUrl, globalThis.location.origin).origin !==
    globalThis.location.origin;

export const isText = (value: unknown): value is string =>
  typeof value === "string" && value.length > 0;

export const isTokenPair = (body: unknown): body is TokenPair =>
  body !== null &&
  typeof body === "object" &&
  "accessToken" in body &&
  isText(body.accessToken);

export const ignoreJsonError = () => null;

export const clearTokens = (tokens?: TokenHolder) => {
  if (!tokens) return;

  tokens.access = undefined;
  tokens.refresh = undefined;
};

export const storeTokens = async (tokens: TokenHolder, response: Response) => {
  const body: unknown = await response.clone().json().catch(ignoreJsonError);

  if (!isTokenPair(body)) return;

  tokens.access = body.accessToken;

  if ("refreshToken" in body && isText(body.refreshToken))
    tokens.refresh = body.refreshToken;
};

export const authorize = (
  tokens: TokenHolder,
  {
    request,
  }: Parameters<BeforeRequestHook>[0] | Parameters<BeforeRetryHook>[0],
) => {
  if (tokens.access && !AUTH_ENDPOINT.test(pathnameOf(request.url)))
    request.headers.set("Authorization", `Bearer ${tokens.access}`);
};

export const refresh = async (
  baseUrl: string,
  wire: Wire,
  lab: boolean,
  random: () => number,
  tokens: TokenHolder | undefined,
  { options, request, response }: Parameters<AfterResponseHook>[0],
) => {
  if (
    response.status !== 401 ||
    /\/auth\/(login|refresh)$/.test(new URL(request.url).pathname)
  )
    return;

  const refreshId = `refresh:${Date.now()}`;

  emitActivity({
    id: refreshId,
    kind: "refresh",
    path: "/auth/refresh",
    status: "retrying",
    text: "refreshing the access token",
  });

  const json: RefreshBody = lab
    ? { expiresInMins: readLab().settings.tokenMinutes }
    : {};

  if (tokens?.refresh) json.refreshToken = tokens.refresh;

  const refreshed = await ky.post(`${baseUrl}/auth/refresh`, {
    credentials: "include",
    fetch: send.bind(undefined, wire),
    hooks: configure(baseUrl, wire, lab, false, random, tokens),
    json,
    retry: 0,
    signal: request.signal,
    throwHttpErrors: false,
  });

  emitActivity({
    id: refreshId,
    kind: "refresh",
    path: "/auth/refresh",
    status: refreshed.ok ? "settled" : "failed",
    statusCode: refreshed.status,
    text: "refreshing the access token",
  });

  if (!refreshed.ok) return response;

  if (tokens) await storeTokens(tokens, refreshed);

  if (lab) restore();

  if (tokens?.access)
    request.headers.set("Authorization", `Bearer ${tokens.access}`);

  return ky(request, {
    ...options,
    fetch: send.bind(undefined, wire),
    hooks: configure(baseUrl, wire, lab, false, random, tokens),
    retry: 0,
  });
};

export const configure = (
  baseUrl: string,
  wire: Wire,
  lab: boolean,
  authenticate: boolean,
  random: () => number,
  tokens?: TokenHolder,
): Hooks => {
  const authHooks = tokens ? [authorize.bind(undefined, tokens)] : [];

  return {
    afterResponse: [
      receive,
      ...(authenticate
        ? [refresh.bind(undefined, baseUrl, wire, lab, random, tokens)]
        : []),
    ],
    beforeError: [reject],
    beforeRequest: [
      ...authHooks,
      lab ? prepare.bind(undefined, baseUrl, random) : start,
    ],
    beforeRetry: [
      ...authHooks,
      lab ? retry.bind(undefined, baseUrl, random) : start,
    ],
  };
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
      { method, path },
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

// Login and refresh responses can contain tokens. Browser cookies handle same-origin auth;
// cross-origin sessions fall back to in-memory bearer tokens when cookies are dropped.
export const post = async <Body>(
  client: KyInstance,
  baseUrl: string,
  tokens: TokenHolder | undefined,
  path: string,
  body: Body,
) => {
  if (path === "/auth/login" || path === "/auth/logout") clearTokens(tokens);

  const response = await client
    .post(baseUrl + path, { json: body })
    .catch(refuse);

  if (tokens && path === "/auth/login") await storeTokens(tokens, response);
};

export const addStatus = (_: undefined, index: number) => 500 + index;

export const createClient = ({
  authenticate = false,
  backoff = 400,
  baseUrl,
  lab = false,
  random = Math.random,
  wire,
}: ClientOptions): HttpClient => {
  const statuses = [429, ...Array.from({ length: 100 }, addStatus)];

  const tokens: TokenHolder | undefined =
    authenticate && isCrossOrigin(baseUrl) ? {} : undefined;

  const client = ky.create({
    credentials: authenticate ? "include" : "same-origin",
    fetch: send.bind(undefined, wire),
    hooks: configure(baseUrl, wire, lab, authenticate, random, tokens),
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
    post: post.bind(undefined, client, baseUrl, tokens),
  };
};
