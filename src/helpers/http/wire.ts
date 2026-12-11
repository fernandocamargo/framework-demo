import type { Wire } from "./types.ts";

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
