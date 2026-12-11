import type {
  ClientOptions,
  HttpClient,
  HttpSlot,
  RequestOptions,
} from "./types.ts";

export { HttpError } from "./error";

export const load = () => import("./client");

export const build = async (options: ClientOptions) => {
  const { createClient } = await load();

  return createClient(options);
};

export const resolve = (slot: HttpSlot, options: ClientOptions) => {
  slot.client ??= build(options);

  return slot.client;
};

export const get =
  (slot: HttpSlot, options: ClientOptions) =>
  async <Value>(
    path: string,
    accepts: (body: unknown) => body is Value,
    request?: RequestOptions,
  ) => {
    request?.signal?.throwIfAborted();

    return (await resolve(slot, options)).get(path, accepts, request);
  };

export const patch =
  (slot: HttpSlot, options: ClientOptions) =>
  async <Value, Body>(
    path: string,
    changes: Body,
    accepts: (body: unknown) => body is Value,
    request?: RequestOptions,
  ) => {
    request?.signal?.throwIfAborted();

    return (await resolve(slot, options)).patch(
      path,
      changes,
      accepts,
      request,
    );
  };

export const remove =
  (slot: HttpSlot, options: ClientOptions) =>
  async <Value>(
    path: string,
    accepts: (body: unknown) => body is Value,
    request?: RequestOptions,
  ) => {
    request?.signal?.throwIfAborted();

    return (await resolve(slot, options)).delete(path, accepts, request);
  };

export const post = async <Body>(
  slot: HttpSlot,
  options: ClientOptions,
  path: string,
  body: Body,
) => (await resolve(slot, options)).post(path, body);

/** Creates a lazy ky-backed HTTP client so ky stays off the initial paint bundle. */
export const createHttp = (options: ClientOptions): HttpClient => {
  const slot: HttpSlot = {};

  return {
    delete: remove(slot, options),
    get: get(slot, options),
    patch: patch(slot, options),
    post: post.bind(undefined, slot, options),
  };
};
