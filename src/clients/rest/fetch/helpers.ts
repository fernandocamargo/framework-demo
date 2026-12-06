import type { Defaults, Options } from "./types";

/** The defaults with the request's own headers over them; `Headers` matches names whatever their case. */
export const mergeHeaders = (
  defaults: HeadersInit,
  overrides: HeadersInit = {},
) => {
  const headers = new Headers(defaults);

  for (const [name, value] of new Headers(overrides)) headers.set(name, value);

  return headers;
};

export const request = (
  defaults: Defaults,
  path: string,
  options: Options = {},
) =>
  fetch(new URL(path, defaults.base), {
    ...options,
    headers: mergeHeaders(defaults.headers, options.headers),
  });
