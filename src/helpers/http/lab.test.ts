import { observe } from "@/services/lab";
import { read } from "@/store/slices/lab/helpers/session";
import initialize from "@/store/slices/lab/settings";
import type { Settings } from "@/store/slices/lab/types";
import { session } from "framework/session";
import { clearActivity, registerActivityListener } from "framework/testing";

import { createHttp } from "./index";
import type { Wire } from "./types";

export const stops = new Set<() => void>();

export const reset = () => {
  for (const stop of stops) stop();
  stops.clear();
  clearActivity();
  session.write("lab/settings", "set", initialize());
  session.write("lab/entries", "set", []);
};

export const change = (payload: Partial<Settings>) =>
  session.write("lab/settings", "change", payload);

export const isText = (body: unknown): body is string =>
  typeof body === "string";

export const respond: Wire = async () => Response.json("ready");

beforeEach(() => {
  reset();
  stops.add(
    registerActivityListener("components/root", observe(), { live: false }),
  );
});

afterEach(reset);

test("latency uses the server parameter and offline prevents transport", async () => {
  const wire = vi.fn<Wire>().mockImplementation(respond);

  const client = createHttp({
    baseUrl: "https://example.test/api",
    lab: true,
    wire,
  });

  change({ latency: 750 });
  await expect(
    client.get("/products", isText, { query: { q: "lamp" } }),
  ).resolves.toBe("ready");
  expect(wire.mock.calls[0]?.[0]).toBe(
    "https://example.test/api/products?q=lamp&delay=750",
  );
  change({ offline: true });
  await expect(client.get("/products", isText)).rejects.toThrow("unreachable");
  expect(wire).toHaveBeenCalledOnce();
  expect(read().entries).toContainEqual(
    expect.objectContaining({
      kind: "fault",
      text: "GET /api/products: offline",
    }),
  );
});

test.each([429, 500] as const)(
  "forced %s uses the API endpoint and ky retries",
  async (force) => {
    const wire = vi.fn<Wire>().mockImplementation(async (address) => {
      expect(address).toBe(`https://example.test/api/http/${force}?delay=250`);

      return Response.json(
        { message: "Forced." },
        { headers: { "retry-after": "0" }, status: force },
      );
    });

    const client = createHttp({
      backoff: 0,
      baseUrl: "https://example.test/api",
      lab: true,
      wire,
    });

    change({ force, latency: 250 });
    await expect(client.get("/products", isText)).rejects.toMatchObject({
      status: force,
    });
    expect(wire).toHaveBeenCalledTimes(3);
    expect(read().entries.some((entry) => entry.kind === "retry")).toBe(true);
    expect(read().entries.some((entry) => entry.kind === "failed")).toBe(true);
  },
);

test("a retry reads current settings and restores the original address", async () => {
  const wire = vi
    .fn<Wire>()
    .mockImplementationOnce(async () => {
      change({ force: 0 });

      return Response.json({ message: "Forced." }, { status: 500 });
    })
    .mockImplementation(respond);

  const client = createHttp({
    backoff: 0,
    baseUrl: "https://example.test",
    lab: true,
    wire,
  });

  change({ force: 500 });
  await expect(client.get("/products/1", isText)).resolves.toBe("ready");
  expect(wire.mock.calls[0]?.[1].method).toBe("GET");
  expect(wire.mock.calls[1]?.[0]).toBe("https://example.test/products/1");
  expect(wire.mock.calls[1]?.[1].method).toBe("GET");
});

test("random failures use /http/500 and tokens stay out of the log", async () => {
  const wire = vi.fn<Wire>().mockImplementation(respond);

  const client = createHttp({
    baseUrl: "https://example.test",
    lab: true,
    random: () => 0.1,
    wire,
  });

  change({ failureRate: 0.5 });
  await client.post("/auth/login", { password: "secret", username: "emilys" });
  expect(wire.mock.calls[0]?.[0]).toBe("https://example.test/http/500");
  expect(wire.mock.calls[0]?.[1].body).toBeUndefined();
  expect(JSON.stringify(read().entries)).not.toContain("secret");
});

test("forced responses do not enable retries for unsafe writes", async () => {
  const wire = vi
    .fn<Wire>()
    .mockResolvedValue(Response.json({ message: "Forced." }, { status: 500 }));

  const client = createHttp({
    backoff: 0,
    baseUrl: "https://example.test",
    lab: true,
    wire,
  });

  change({ force: 500 });
  await expect(
    client.patch("/products/1", { stock: 7 }, isText),
  ).rejects.toMatchObject({ status: 500 });
  expect(wire).toHaveBeenCalledOnce();
});

test("a simulated expired access token uses one cookie refresh and restores the original request", async () => {
  const wire = vi.fn<Wire>().mockImplementation(async (address) => {
    if (address.endsWith("/http/401"))
      return Response.json({ message: "Expired." }, { status: 401 });

    if (address.endsWith("/auth/refresh")) {
      return Response.json({});
    }

    return Response.json("ready");
  });

  const client = createHttp({
    authenticate: true,
    baseUrl: "https://example.test",
    lab: true,
    wire,
  });

  change({ expired: true, tokenMinutes: 5 });
  await expect(client.patch("/products/1", { stock: 7 }, isText)).resolves.toBe(
    "ready",
  );
  expect(wire.mock.calls.map(([address]) => address)).toEqual([
    "https://example.test/http/401",
    "https://example.test/auth/refresh",
    "https://example.test/products/1",
  ]);
  expect(wire.mock.calls[1]?.[1].credentials).toBe("include");
  expect(wire.mock.calls[1]?.[1].body).toBe('{"expiresInMins":5}');
  expect(wire.mock.calls[2]?.[1]).toMatchObject({
    body: '{"stock":7}',
    method: "PATCH",
  });
  expect(read().settings.expired).toBe(false);
});

test("a simulated expired access token refreshes cross-origin bearer tokens and updates Authorization", async () => {
  const wire = vi.fn<Wire>().mockImplementation(async (address) => {
    if (address.endsWith("/auth/login"))
      return Response.json({
        accessToken: "access-1",
        refreshToken: "refresh-1",
      });

    if (address.endsWith("/http/401"))
      return Response.json({ message: "Expired." }, { status: 401 });

    if (address.endsWith("/auth/refresh"))
      return Response.json({
        accessToken: "access-2",
        refreshToken: "refresh-2",
      });

    return Response.json("ready");
  });

  const client = createHttp({
    authenticate: true,
    baseUrl: "https://example.test",
    lab: true,
    wire,
  });

  await client.post("/auth/login", { password: "secret", username: "emilys" });
  change({ expired: true, tokenMinutes: 5 });
  await expect(client.patch("/products/1", { stock: 7 }, isText)).resolves.toBe(
    "ready",
  );
  expect(wire.mock.calls.map(([address]) => address)).toEqual([
    "https://example.test/auth/login",
    "https://example.test/http/401",
    "https://example.test/auth/refresh",
    "https://example.test/products/1",
  ]);
  expect(wire.mock.calls[2]?.[1].body).toBe(
    JSON.stringify({ expiresInMins: 5, refreshToken: "refresh-1" }),
  );
  expect(
    new Headers(wire.mock.calls[2]?.[1].headers).get("authorization"),
  ).toBeNull();
  expect(
    new Headers(wire.mock.calls[3]?.[1].headers).get("authorization"),
  ).toBe("Bearer access-2");
  expect(read().settings.expired).toBe(false);
});
