// HTTP retry and response validation against fixed responses, without a network.

import { createHttp } from "./index";
import type { Wire } from "./types.ts";
import { send } from "./wire";

export const isText = (value: unknown): value is string =>
  typeof value === "string";

export const respond = (url: URL, init: RequestInit) => {
  init.signal?.throwIfAborted();

  if (url.pathname === "/status") return Response.json("ready");

  return Response.json(
    { message: `No route for ${init.method} ${url.pathname}` },
    { status: 404 },
  );
};

export function client(
  intercept?: (
    url: URL,
    init: RequestInit,
    calls: number,
  ) => Response | undefined,
) {
  const calls: string[] = [];

  const wire: Wire = async (address, init) => {
    const url = new URL(address);
    calls.push(`${init.method} ${url.pathname}`);

    return intercept?.(url, init, calls.length) ?? respond(url, init);
  };

  // No wait between retries, and no random failure unless a test sets the rate.
  return {
    calls,
    http: createHttp({
      backoff: 0,
      baseUrl: "http://memory.invalid",
      random: () => 0.5,
      wire,
    }),
  };
}

export const status = (code: number, headers: Record<string, string> = {}) =>
  new Response(JSON.stringify({ message: `Status ${code}` }), {
    headers,
    status: code,
  });

test("a read that meets a 500 is sent again, twice at most", async () => {
  const flaky = client((_, __, calls) =>
    calls <= 2 ? status(500) : undefined,
  );

  await expect(flaky.http.get("/status", isText)).resolves.toBe("ready");
  expect(flaky.calls).toHaveLength(3);

  const down = client(() => status(500));
  await expect(down.http.get("/status", isText)).rejects.toMatchObject({
    name: "HttpError",
    status: 500,
  });
  expect(down.calls).toHaveLength(3);
});

test("a busy API can be retried after a 429", async () => {
  const busy = client((_, __, calls) =>
    calls === 1 ? status(429, { "retry-after": "0" }) : undefined,
  );

  await expect(busy.http.get("/status", isText)).resolves.toBe("ready");
  expect(busy.calls).toHaveLength(2);
});

test("a request that the API refuses is not sent again", async () => {
  const { calls, http } = client();
  await expect(http.get("/missing", isText)).rejects.toMatchObject({
    message: "No route for GET /missing",
    status: 404,
  });
  expect(calls).toHaveLength(1);
});

test("an aborted request stops waiting for its retry", async () => {
  const controller = new AbortController();
  const wire: Wire = async () => new Response("{}", { status: 500 });

  const http = createHttp({
    backoff: 60_000,
    baseUrl: "http://memory.invalid",
    wire,
  });

  const pending = http.get("/status", isText, {
    signal: controller.signal,
  });

  setTimeout(() => controller.abort(), 0);
  await expect(pending).rejects.toMatchObject({ name: "AbortError" });
});

test("a successful response with the wrong shape is rejected without retrying", async () => {
  const { calls, http } = client(() => new Response("123"));

  await expect(http.get("/status", isText)).rejects.toThrow(
    "Unexpected response",
  );
  expect(calls).toHaveLength(1);
});

// A body that is not JSON, on a status that said it was, ends the request as a wrong shape does.
test("a successful response that is not JSON is rejected without retrying", async () => {
  const { calls, http } = client(() => new Response("<html>not json</html>"));

  await expect(http.get("/status", isText)).rejects.toThrow(
    "Malformed response",
  );
  expect(calls).toHaveLength(1);
});

export const writeResponse = async (address: string, request: RequestInit) => {
  expect(address).toBe("https://example.test/stock");
  expect(request.method).toBe("PATCH");
  expect(request.headers).toEqual({ "content-type": "application/json" });
  expect(request.body).toBe('{"stock":4}');

  return Response.json("written");
};

export const writeInvalid = async () => Response.json({ stock: "four" });

export const writeMalformed = async () =>
  new Response("broken", { status: 200 });

export const writeRefused = async () =>
  Response.json({ message: "Refused" }, { status: 400 });

export async function checkWrite() {
  const client = createHttp({
    baseUrl: "https://example.test",
    wire: writeResponse,
  });

  expect(await client.patch("/stock", { stock: 4 }, isText)).toBe("written");
}

export const captureError = (cause: unknown) => cause;

export async function checkWriteFailures() {
  const invalid = createHttp({
    baseUrl: "https://example.test",
    wire: writeInvalid,
  });

  const malformed = createHttp({
    baseUrl: "https://example.test",
    wire: writeMalformed,
  });

  const refused = createHttp({
    baseUrl: "https://example.test",
    wire: writeRefused,
  });

  await expect(invalid.patch("/stock", {}, isText)).rejects.toMatchObject({
    message: "Unexpected response for PATCH /stock.",
    method: "PATCH",
    path: "/stock",
    status: 200,
  });

  const malformedError = await malformed
    .patch("/stock", {}, isText)
    .catch(captureError);

  expect(malformedError).toMatchObject({
    message: "Malformed response for PATCH /stock.",
    method: "PATCH",
    path: "/stock",
    status: 200,
  });
  expect(
    malformedError instanceof Error && malformedError.cause,
  ).toBeInstanceOf(SyntaxError);

  const refusedError = await refused
    .patch("/stock", {}, isText)
    .catch(captureError);

  expect(refusedError).toMatchObject({
    message: "Refused",
    method: "PATCH",
    path: "/stock",
    status: 400,
  });
  expect(refusedError instanceof Error && refusedError.cause).toBeInstanceOf(
    Error,
  );
  const controller = new AbortController();
  controller.abort();
  await expect(
    refused.patch("/stock", {}, isText, { signal: controller.signal }),
  ).rejects.toThrow("aborted");
}

test("PATCH sends a JSON body and validates the answer", checkWrite);

test(
  "PATCH refuses malformed answers, server errors and aborted writes",
  checkWriteFailures,
);

export async function checkWriteOnce() {
  const wire = vi
    .fn<Wire>()
    .mockResolvedValue(
      Response.json({ message: "Unavailable" }, { status: 503 }),
    );

  const client = createHttp({ baseUrl: "https://example.test", wire });
  await expect(client.patch("/stock", {}, isText)).rejects.toMatchObject({
    status: 503,
  });
  expect(wire).toHaveBeenCalledOnce();
}

test(
  "PATCH never retries a write after an uncertain server failure",
  checkWriteOnce,
);

export const connectAuthenticated = (wire: Wire) =>
  createHttp({
    authenticate: true,
    backoff: 0,
    baseUrl: "https://example.test",
    wire,
  });

export async function checkRefresh() {
  const wire = vi
    .fn<Wire>()
    .mockResolvedValueOnce(status(401))
    .mockResolvedValueOnce(Response.json({}))
    .mockResolvedValueOnce(Response.json("ready"));

  const http = connectAuthenticated(wire);

  await expect(http.get("/auth/me", isText)).resolves.toBe("ready");
  expect(wire.mock.calls.map(readCall)).toEqual([
    ["https://example.test/auth/me", "GET", "include"],
    ["https://example.test/auth/refresh", "POST", "include"],
    ["https://example.test/auth/me", "GET", "include"],
  ]);
  expect(wire.mock.calls[1]?.[1].body).toBe("{}");
  expect(
    new Headers(wire.mock.calls[2]?.[1].headers).has("authorization"),
  ).toBe(false);
}

export const readCall = ([url, request]: Parameters<Wire>) => [
  url,
  request.method,
  request.credentials,
];

export async function checkSecondRefusal() {
  const wire = vi
    .fn<Wire>()
    .mockResolvedValueOnce(status(401))
    .mockResolvedValueOnce(Response.json({}))
    .mockResolvedValueOnce(status(401));

  await expect(
    connectAuthenticated(wire).get("/auth/me", isText),
  ).rejects.toMatchObject({ status: 401 });
  expect(wire).toHaveBeenCalledTimes(3);
}

export async function checkRefreshRefusal() {
  const wire = vi.fn<Wire>().mockImplementation(refuseAuthentication);

  await expect(
    connectAuthenticated(wire).get("/auth/me", isText),
  ).rejects.toMatchObject({ status: 401 });
  expect(wire).toHaveBeenCalledTimes(2);
  await expect(
    connectAuthenticated(wire).post("/auth/login", {}),
  ).rejects.toMatchObject({ status: 401 });
  expect(wire).toHaveBeenCalledTimes(3);
}

export async function checkRefreshWrite() {
  const wire = vi
    .fn<Wire>()
    .mockResolvedValueOnce(status(401))
    .mockResolvedValueOnce(Response.json({}))
    .mockResolvedValueOnce(Response.json("written"));

  await expect(
    connectAuthenticated(wire).patch("/stock", { stock: 4 }, isText),
  ).resolves.toBe("written");
  expect(wire.mock.calls[2]?.[1].body).toBe('{"stock":4}');
  expect(wire.mock.calls[2]?.[1].method).toBe("PATCH");
}

export async function checkRetryPolicy() {
  vi.useFakeTimers();

  const wire = vi
    .fn<Wire>()
    .mockResolvedValueOnce(status(599, { "retry-after": "1" }))
    .mockResolvedValueOnce(status(500))
    .mockResolvedValueOnce(Response.json("ready"));

  const http = createHttp({
    baseUrl: "https://example.test",
    random: zero,
    wire,
  });

  const pending = http.get("/status", isText);
  await vi.advanceTimersByTimeAsync(999);
  expect(wire).toHaveBeenCalledOnce();
  await vi.advanceTimersByTimeAsync(1);
  expect(wire).toHaveBeenCalledTimes(2);
  await vi.advanceTimersByTimeAsync(399);
  expect(wire).toHaveBeenCalledTimes(2);
  await vi.advanceTimersByTimeAsync(1);
  await expect(pending).resolves.toBe("ready");
  expect(wire).toHaveBeenCalledTimes(3);
}

export const zero = () => 0;

afterEach(vi.useRealTimers);

test("a 401 refreshes with cookies and repeats the read once", checkRefresh);

test("a second 401 fails without another refresh", checkSecondRefusal);

test("refresh and login refusals cannot recurse", checkRefreshRefusal);

test("an authorized repeat retains the write body", checkRefreshWrite);

test(
  "Ky respects Retry-After, all server failures and the existing backoff",
  checkRetryPolicy,
);

export const refuseAuthentication = async () => status(401);

export const readMissingBody = () => undefined;

export async function checkMissingStream() {
  const descriptor = Object.getOwnPropertyDescriptor(Request.prototype, "body");

  Object.defineProperty(Request.prototype, "body", {
    configurable: true,
    get: readMissingBody,
  });

  try {
    const wire = vi.fn<Wire>().mockResolvedValue(Response.json("written"));

    const request = new Request("https://example.test/stock", {
      body: '{"stock":4}',
      method: "PATCH",
    });

    await send(wire, request);
    expect(wire.mock.calls[0]?.[1].body).toBe('{"stock":4}');
  } finally {
    if (descriptor)
      Object.defineProperty(Request.prototype, "body", descriptor);
    else Reflect.deleteProperty(Request.prototype, "body");
  }
}

test(
  "a write preserves JSON when Request.body is unavailable",
  checkMissingStream,
);

export async function checkDeletion() {
  const wire = vi
    .fn<Wire>()
    .mockResolvedValueOnce(status(401))
    .mockResolvedValueOnce(Response.json({}))
    .mockResolvedValueOnce(Response.json("removed"));

  await expect(
    connectAuthenticated(wire).delete("/products/1", isText),
  ).resolves.toBe("removed");
  expect(wire.mock.calls.map(readCall)).toEqual([
    ["https://example.test/products/1", "DELETE", "include"],
    ["https://example.test/auth/refresh", "POST", "include"],
    ["https://example.test/products/1", "DELETE", "include"],
  ]);
  const refused = vi.fn<Wire>().mockResolvedValue(status(503));
  await expect(
    connectAuthenticated(refused).delete("/products/1", isText),
  ).rejects.toMatchObject({ status: 503 });
  expect(refused).toHaveBeenCalledOnce();
  await expect(
    createHttp({ baseUrl: "https://example.test", wire: writeInvalid }).delete(
      "/products/1",
      isText,
    ),
  ).rejects.toThrow("Unexpected response for DELETE");
  await expect(
    createHttp({
      baseUrl: "https://example.test",
      wire: writeMalformed,
    }).delete("/products/1", isText),
  ).rejects.toThrow("Malformed response for DELETE");
  const controller = new AbortController();
  controller.abort();
  await expect(
    connectAuthenticated(writeRefused).delete("/products/1", isText, {
      signal: controller.signal,
    }),
  ).rejects.toThrow("aborted");
}

test(
  "DELETE validates answers, refreshes once and never retries uncertain failures",
  checkDeletion,
);

export async function checkAbortRetention() {
  const pending = Promise.withResolvers<Response>();
  const signals: Array<AbortSignal | undefined> = [];
  const controller = new AbortController();

  const wire: Wire = (_url, init) => {
    signals.push(init.signal ?? undefined);

    return pending.promise;
  };

  const http = createHttp({
    baseUrl: "https://memory.invalid",
    wire,
  });

  const result = http
    .get("/status", isText, { signal: controller.signal })
    .catch(String);

  await vi.waitFor(() => expect(signals).toHaveLength(1));

  const [signal] = signals;
  expect(signal?.aborted).toBe(false);
  globalThis.gc?.();
  controller.abort();
  expect(signal?.aborted).toBe(true);
  pending.resolve(Response.json("ready"));
  await result;
}

test(
  "send retains the request signal across garbage collection until wire settles",
  checkAbortRetention,
);

export const headerOf = (call: Parameters<Wire> | undefined, name: string) =>
  new Headers(call?.[1].headers).get(name);

export async function checkCrossOriginBearer() {
  const wire = vi
    .fn<Wire>()
    .mockResolvedValueOnce(
      Response.json({ accessToken: "access-1", refreshToken: "refresh-1" }),
    )
    .mockResolvedValueOnce(status(500))
    .mockResolvedValueOnce(status(401))
    .mockResolvedValueOnce(
      Response.json({ accessToken: "access-2", refreshToken: "refresh-2" }),
    )
    .mockResolvedValueOnce(Response.json("ready"))
    .mockResolvedValueOnce(Response.json({}))
    .mockResolvedValueOnce(Response.json("guest"));

  const http = connectAuthenticated(wire);

  await http.post("/auth/login", { password: "secret", username: "emilys" });
  expect(headerOf(wire.mock.calls[0], "authorization")).toBeNull();

  await expect(http.get("/auth/me", isText)).resolves.toBe("ready");
  expect(headerOf(wire.mock.calls[1], "authorization")).toBe("Bearer access-1");
  expect(headerOf(wire.mock.calls[2], "authorization")).toBe("Bearer access-1");
  expect(wire.mock.calls[3]?.[0]).toBe("https://example.test/auth/refresh");
  expect(headerOf(wire.mock.calls[3], "authorization")).toBeNull();
  expect(wire.mock.calls[3]?.[1].body).toBe(
    JSON.stringify({ refreshToken: "refresh-1" }),
  );
  expect(headerOf(wire.mock.calls[4], "authorization")).toBe("Bearer access-2");

  await http.post("/auth/logout", {});
  expect(headerOf(wire.mock.calls[5], "authorization")).toBeNull();

  await expect(http.get("/auth/me", isText)).resolves.toBe("guest");
  expect(headerOf(wire.mock.calls[6], "authorization")).toBeNull();
}

export async function checkSameOriginCookies() {
  const origin = globalThis.location.origin;

  const wire = vi
    .fn<Wire>()
    .mockResolvedValueOnce(
      Response.json({ accessToken: "access-1", refreshToken: "refresh-1" }),
    )
    .mockResolvedValueOnce(status(401))
    .mockResolvedValueOnce(
      Response.json({ accessToken: "access-2", refreshToken: "refresh-2" }),
    )
    .mockResolvedValueOnce(Response.json("ready"));

  const http = createHttp({
    authenticate: true,
    backoff: 0,
    baseUrl: origin,
    wire,
  });

  await http.post("/auth/login", { password: "secret", username: "emilys" });
  await expect(http.get("/auth/me", isText)).resolves.toBe("ready");
  expect(wire.mock.calls[2]?.[0]).toBe(`${origin}/auth/refresh`);
  expect(wire.mock.calls[2]?.[1].body).toBe("{}");
  expect(
    wire.mock.calls.every((call) => !headerOf(call, "authorization")),
  ).toBe(true);
}

export async function checkCrossOriginWithoutTokens() {
  const wire = vi
    .fn<Wire>()
    .mockResolvedValueOnce(Response.json({}))
    .mockResolvedValueOnce(Response.json("ready"))
    .mockResolvedValueOnce(
      Response.json({ accessToken: "access-1", refreshToken: "refresh-1" }),
    )
    .mockResolvedValueOnce(status(401))
    .mockResolvedValueOnce(Response.json("cleared"));

  const http = connectAuthenticated(wire);

  await http.post("/auth/login", {});
  await expect(http.get("/auth/me", isText)).resolves.toBe("ready");
  expect(headerOf(wire.mock.calls[1], "authorization")).toBeNull();

  await http.post("/auth/login", {});
  await expect(http.post("/auth/login", {})).rejects.toMatchObject({
    status: 401,
  });
  await expect(http.get("/auth/me", isText)).resolves.toBe("cleared");
  expect(headerOf(wire.mock.calls[4], "authorization")).toBeNull();
}

test(
  "cross-origin auth uses in-memory bearer tokens on reads, retries, refresh and logout",
  checkCrossOriginBearer,
);

test(
  "same-origin auth remains cookie-only even when login and refresh return tokens",
  checkSameOriginCookies,
);

test(
  "cross-origin auth omits bearer headers without tokens and clears stale tokens on login",
  checkCrossOriginWithoutTokens,
);
