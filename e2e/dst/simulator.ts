// In-process loopback HTTP server for Deterministic Simulation Testing (DST).
// Serves BOTH the unmodified pre-built `dist/` SPA and a deterministic `/api/*` backend
// over localhost HTTP with zero Playwright CDP/IPC route overhead and real browser
// `HttpOnly` cookie jars across Chromium, Firefox, and WebKit.

import { existsSync, readFileSync, statSync } from "node:fs";
import { createServer } from "node:http";
import type { IncomingMessage, Server, ServerResponse } from "node:http";
import type { AddressInfo } from "node:net";
import path from "node:path";

import {
  isCredentials,
  match,
  people,
} from "../../src/clients/dummyjson/auth.ts";
import {
  catalogue,
  categories,
  detailedCarts,
  inventory,
  pagedCarts,
  picture,
  reviews,
  users,
} from "../../src/clients/dummyjson/fixtures.ts";
import {
  compare,
  identify,
  matches,
} from "../../src/clients/dummyjson/helpers/mocks.ts";
import { isRecord } from "../../src/helpers/message/index.ts";
import type { Product } from "../../src/services/products/types.ts";
import type { Prng } from "./prng.ts";

export type FaultOutcome =
  | { body?: { message: string }; kind: "status"; status: number }
  | { kind: "abort" }
  | { kind: "dropCookies" }
  | { kind: "malformed"; raw?: string; status?: number }
  | { kind: "pass" };

export type RouteMatcher =
  | { method?: string; path: string; pattern?: undefined }
  | { method?: string; path?: undefined; pattern: RegExp };

export type FaultRule = {
  id: string;
  match: RouteMatcher;
  outcome: FaultOutcome;
  remaining?: number;
};

export type ChaosConfig = {
  abortRate?: number;
  malformedRate?: number;
  prng: Prng;
  rateLimitRate?: number;
  serverErrorRate?: number;
};

export type BarrierHandle = {
  arrived: Promise<void>;
  count: () => number;
  release: (override?: FaultOutcome) => void;
};

export type TapeEntry = {
  cookie: string;
  id: number;
  method: string;
  outcome: string;
  path: string;
  status: number;
};

type Deferred<Value> = {
  promise: Promise<Value>;
  resolve: (value: Value) => void;
};

type PendingBarrier = {
  arrived: Deferred<void>;
  gate: Deferred<FaultOutcome | undefined>;
  hits: number;
  match: RouteMatcher;
  released: boolean;
};

const createDeferred = <Value>(): Deferred<Value> => {
  let resolve: (value: Value) => void = () => undefined;

  const promise = new Promise<Value>((done) => {
    resolve = done;
  });

  return { promise, resolve };
};

const MIME = new Map<string, string>([
  [".css", "text/css; charset=utf-8"],
  [".html", "text/html; charset=utf-8"],
  [".js", "text/javascript; charset=utf-8"],
  [".json", "application/json; charset=utf-8"],
  [".mjs", "text/javascript; charset=utf-8"],
  [".png", "image/png"],
  [".svg", "image/svg+xml"],
  [".woff2", "font/woff2"],
]);

const parseCookies = (header: string | undefined): Map<string, string> => {
  const result = new Map<string, string>();

  if (!header) return result;

  for (const part of header.split(";")) {
    const index = part.indexOf("=");

    if (index === -1) continue;

    const key = part.slice(0, index).trim();
    const value = part.slice(index + 1).trim();

    if (key) result.set(key, decodeURIComponent(value));
  }

  return result;
};

const readBody = (req: IncomingMessage): Promise<string> =>
  new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    req.on("data", (chunk: Buffer) => chunks.push(chunk));
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });

const parseJson = (raw: string): object | undefined => {
  if (!raw) return undefined;

  try {
    const parsed: unknown = JSON.parse(raw);

    return isRecord(parsed) ? parsed : undefined;
  } catch {
    return undefined;
  }
};

const matchesRule = (
  matcher: RouteMatcher,
  method: string,
  fullPath: string,
) => {
  if (matcher.method && matcher.method.toUpperCase() !== method.toUpperCase())
    return false;

  if (matcher.path !== undefined)
    return fullPath === matcher.path || fullPath.startsWith(`${matcher.path}?`);

  return matcher.pattern.test(fullPath);
};

const sendPayload = (
  res: ServerResponse,
  status: number,
  payload: string,
  setCookie?: string,
) => {
  res.setHeader("cache-control", "no-store");
  res.setHeader("content-type", "application/json; charset=utf-8");

  if (setCookie) res.setHeader("set-cookie", setCookie);

  res.writeHead(status);
  res.end(payload);
};

const isAddressInfo = (
  value: AddressInfo | null | string | undefined,
): value is AddressInfo => Boolean(value && isRecord(value) && "port" in value);

const readPort = (server: Server | undefined): number => {
  const address = server?.address();

  return isAddressInfo(address) ? address.port : 0;
};

export class LoopbackSimulator {
  get baseURL(): string {
    return `http://127.0.0.1:${this.port}`;
  }
  private barriers: PendingBarrier[] = [];
  private chaos: ChaosConfig | undefined;
  private distDir: string;
  private fileCache = new Map<string, { body: Buffer; type: string }>();
  private nextId = 1;
  private port = 0;
  private products: Product[] = [];
  private rules: FaultRule[] = [];
  private server: Server | undefined;

  private tapeEntries: TapeEntry[] = [];

  constructor(distDir = path.resolve(import.meta.dirname, "../../dist")) {
    this.distDir = distDir;
    this.reset();
  }

  clearRules(): void {
    this.rules = [];
  }

  disableChaos(): void {
    this.chaos = undefined;
  }

  enableChaos(config: ChaosConfig): void {
    this.chaos = config;
  }

  /** Holds matching requests at an explicit concurrency barrier until `release()` is called. */
  hold(match: RouteMatcher): BarrierHandle {
    const barrier: PendingBarrier = {
      arrived: createDeferred<void>(),
      gate: createDeferred<FaultOutcome | undefined>(),
      hits: 0,
      match,
      released: false,
    };

    this.barriers.push(barrier);

    return {
      arrived: barrier.arrived.promise,
      count: () => barrier.hits,
      release: (override?: FaultOutcome) => {
        if (barrier.released) return;

        barrier.released = true;
        barrier.gate.resolve(override);
      },
    };
  }

  /** Registers a deterministic outcome rule (evaluated in registration order). */
  on(match: RouteMatcher, outcome: FaultOutcome, times?: number): void {
    this.rules.push({
      id: `rule-${this.rules.length + 1}`,
      match,
      outcome,
      remaining: times,
    });
  }

  pendingBarriers(): number {
    return this.barriers.filter(
      (barrier) => !barrier.released && barrier.hits > 0,
    ).length;
  }

  requestsFor(method: string, pathPrefix: string): TapeEntry[] {
    return this.tapeEntries.filter(
      (entry) =>
        entry.method === method.toUpperCase() &&
        (entry.path === pathPrefix || entry.path.startsWith(`${pathPrefix}?`)),
    );
  }

  reset(): void {
    this.releaseAllBarriers();
    this.barriers = [];
    this.chaos = undefined;
    this.nextId = 1;
    this.products = catalogue.map((product) => ({ ...product }));
    this.rules = [];
    this.tapeEntries = [];
  }

  /** Registers a sequence of outcomes for successive matching requests. */
  sequence(match: RouteMatcher, outcomes: readonly FaultOutcome[]): void {
    for (const outcome of outcomes) this.on(match, outcome, 1);
  }

  async start(): Promise<void> {
    if (!existsSync(path.join(this.distDir, "index.html")))
      throw new Error(
        `Missing production build in ${this.distDir}. Run \`VITE_API_URL=/api npm run build\` first.`,
      );

    this.server = createServer((req, res) => {
      void this.handle(req, res);
    });

    await new Promise<void>((resolve) => {
      this.server?.listen(0, "127.0.0.1", () => {
        this.port = readPort(this.server);
        resolve();
      });
    });
  }

  async stop(): Promise<void> {
    this.releaseAllBarriers();

    if (!this.server) return;

    await new Promise<void>((resolve) => {
      this.server?.close(() => resolve());
    });
    this.server = undefined;
  }

  tape(): readonly TapeEntry[] {
    return this.tapeEntries;
  }

  private async handle(
    req: IncomingMessage,
    res: ServerResponse,
  ): Promise<void> {
    const url = new URL(req.url ?? "/", this.baseURL);
    const { pathname, search } = url;
    const method = (req.method ?? "GET").toUpperCase();

    if (pathname === "/__dst/picture.svg") {
      res.writeHead(200, { "content-type": "image/svg+xml" });
      res.end(picture);

      return;
    }

    if (!pathname.startsWith("/api/")) {
      this.serveStatic(pathname, res);

      return;
    }

    const fullPath = `${pathname}${search}`;
    const cookies = parseCookies(req.headers.cookie);
    const account = cookies.get("demoAccount") ?? "";

    const rawBody =
      method === "POST" || method === "PATCH" || method === "PUT"
        ? await readBody(req)
        : "";

    // Hold at the first matching unreleased barrier before evaluating response rules.
    const barrier = this.barriers.find(
      (candidate) =>
        !candidate.released && matchesRule(candidate.match, method, fullPath),
    );

    let outcome: FaultOutcome | undefined;

    if (barrier) {
      barrier.hits += 1;
      barrier.arrived.resolve();
      outcome = await barrier.gate.promise;
    }

    outcome ??= this.pickRule(method, fullPath) ?? this.pickChaos();

    if (outcome?.kind === "abort") {
      this.record(method, fullPath, account, "abort", 0);
      req.socket.destroy();

      return;
    }

    if (outcome?.kind === "malformed") {
      const status = outcome.status ?? 200;
      this.record(method, fullPath, account, "malformed", status);
      sendPayload(res, status, outcome.raw ?? '{"unexpected":true}');

      return;
    }

    if (outcome?.kind === "status") {
      this.record(
        method,
        fullPath,
        account,
        `status:${outcome.status}`,
        outcome.status,
      );
      sendPayload(
        res,
        outcome.status,
        JSON.stringify(
          outcome.body ?? { message: `Simulated ${outcome.status}.` },
        ),
      );

      return;
    }

    const dropCookies = outcome?.kind === "dropCookies";
    this.serveApi(
      method,
      pathname,
      url.searchParams,
      account,
      rawBody,
      dropCookies,
      res,
    );
  }

  private pickChaos(): FaultOutcome | undefined {
    if (!this.chaos) return undefined;

    const {
      abortRate = 0,
      malformedRate = 0,
      prng,
      rateLimitRate = 0,
      serverErrorRate = 0,
    } = this.chaos;

    const roll = prng.next();
    let cursor = serverErrorRate;

    if (roll < cursor)
      return {
        body: { message: "Simulated server failure." },
        kind: "status",
        status: 500,
      };

    cursor += rateLimitRate;

    if (roll < cursor)
      return {
        body: { message: "Rate limited." },
        kind: "status",
        status: 429,
      };

    cursor += malformedRate;

    if (roll < cursor)
      return { kind: "malformed", raw: "{not-valid-json", status: 200 };

    cursor += abortRate;

    if (roll < cursor) return { kind: "abort" };

    return undefined;
  }

  private pickRule(method: string, fullPath: string): FaultOutcome | undefined {
    for (const rule of this.rules) {
      if (!matchesRule(rule.match, method, fullPath)) continue;

      if (rule.remaining !== undefined) {
        if (rule.remaining <= 0) continue;

        rule.remaining -= 1;
      }

      return rule.outcome;
    }

    return undefined;
  }

  private record(
    method: string,
    fullPath: string,
    cookie: string,
    outcome: string,
    status: number,
  ) {
    this.tapeEntries.push({
      cookie,
      id: this.nextId++,
      method,
      outcome,
      path: fullPath,
      status,
    });
  }

  private releaseAllBarriers(): void {
    for (const barrier of this.barriers) {
      if (!barrier.released) {
        barrier.released = true;
        barrier.gate.resolve(undefined);
      }
    }
  }

  private serveApi(
    method: string,
    pathname: string,
    searchParams: URLSearchParams,
    account: string,
    rawBody: string,
    dropCookies: boolean,
    res: ServerResponse,
  ): void {
    const body = parseJson(rawBody);

    const fullPath = searchParams.size
      ? `${pathname}?${searchParams.toString()}`
      : pathname;

    if (pathname === "/api/auth/me" && method === "GET") {
      const person = people.find(match.bind(undefined, account));

      if (!person) {
        this.record(method, fullPath, account, "guest", 401);
        sendPayload(res, 401, JSON.stringify({ message: "Guest." }));

        return;
      }

      this.record(method, fullPath, account, "ok", 200);
      sendPayload(res, 200, JSON.stringify(person));

      return;
    }

    if (pathname === "/api/auth/login" && method === "POST") {
      const person = isCredentials(body)
        ? people.find(match.bind(undefined, body.username))
        : undefined;

      if (
        !person ||
        !isCredentials(body) ||
        body.password !== person.password
      ) {
        this.record(method, fullPath, account, "invalid-credentials", 400);
        sendPayload(
          res,
          400,
          JSON.stringify({ message: "Invalid credentials." }),
        );

        return;
      }

      const cookie = dropCookies
        ? undefined
        : `demoAccount=${person.username}; Path=/api; HttpOnly; SameSite=Lax`;

      this.record(
        method,
        fullPath,
        person.username,
        dropCookies ? "dropCookies" : "login",
        200,
      );
      sendPayload(res, 200, "{}", cookie);

      return;
    }

    if (pathname === "/api/auth/refresh" && method === "POST") {
      if (!account) {
        this.record(method, fullPath, account, "refresh-guest", 401);
        sendPayload(res, 401, JSON.stringify({ message: "Guest." }));

        return;
      }

      this.record(method, fullPath, account, "refresh", 200);
      sendPayload(
        res,
        200,
        "{}",
        "demoRenewed=true; Path=/api; HttpOnly; SameSite=Lax",
      );

      return;
    }

    if (method === "GET") {
      const orderMatch = /^\/api\/(carts|users)(?:\/([^/]+))?$/u.exec(pathname);

      if (orderMatch) {
        const [, resource, id] = orderMatch;
        const carts = resource === "carts";

        const payload = id
          ? (carts ? detailedCarts : users).find(identify.bind(undefined, id))
          : carts
            ? { carts: pagedCarts, total: pagedCarts.length }
            : { total: users.length, users };

        const status = payload ? 200 : 404;

        this.record(
          method,
          fullPath,
          account,
          payload ? "ok" : "not-found",
          status,
        );
        sendPayload(
          res,
          status,
          JSON.stringify(
            payload ?? {
              message: carts ? "Cart not found." : "User not found.",
            },
          ),
        );

        return;
      }
    }

    if (pathname === "/api/products/categories" && method === "GET") {
      this.record(method, fullPath, account, "ok", 200);
      sendPayload(res, 200, JSON.stringify(categories));

      return;
    }

    if (pathname === "/api/products/add" && method === "POST") {
      const first = this.products[0];

      if (!first || !body) {
        this.record(method, fullPath, account, "invalid-product", 400);
        sendPayload(res, 400, JSON.stringify({ message: "Invalid product." }));

        return;
      }

      const created: Product = {
        ...first,
        ...body,
        id: 999,
        rating: 0,
        thumbnail: "",
      };

      this.products.push(created);
      this.record(method, fullPath, account, "created", 200);
      sendPayload(res, 200, JSON.stringify(created));

      return;
    }

    if (
      (pathname === "/api/products" ||
        pathname === "/api/products/search" ||
        pathname.startsWith("/api/products/category/")) &&
      method === "GET"
    ) {
      if (
        pathname === "/api/products" &&
        searchParams.get("select") === "title,category,price,stock"
      ) {
        this.record(method, fullPath, account, "inventory", 200);
        sendPayload(res, 200, JSON.stringify(inventory));

        return;
      }

      const category = pathname.startsWith("/api/products/category/")
        ? decodeURIComponent(pathname.slice("/api/products/category/".length))
        : "";

      const found = this.products
        .filter(matches.bind(undefined, category, searchParams.get("q") ?? ""))
        .sort(
          compare.bind(
            undefined,
            searchParams.get("sortBy") ?? "title",
            searchParams.get("order") ?? "asc",
          ),
        );

      const skip = Number(searchParams.get("skip") ?? 0);
      const limit = Number(searchParams.get("limit") ?? 30);

      this.record(method, fullPath, account, "ok", 200);
      sendPayload(
        res,
        200,
        JSON.stringify({
          products: found.slice(skip, limit === 0 ? undefined : skip + limit),
          total: found.length,
        }),
      );

      return;
    }

    const productMatch = /^\/api\/products\/(\d+)$/u.exec(pathname);

    if (productMatch) {
      const id = productMatch[1] ?? "";
      const product = this.products.find(identify.bind(undefined, id));

      if (method === "PATCH") {
        if (!product || !body) {
          this.record(method, fullPath, account, "refused", 400);
          sendPayload(res, 400, JSON.stringify({ message: "Save refused." }));

          return;
        }

        Object.assign(product, body);
        this.record(method, fullPath, account, "updated", 200);
        sendPayload(res, 200, JSON.stringify(product));

        return;
      }

      if (method === "DELETE") {
        if (!product) {
          this.record(method, fullPath, account, "not-found", 404);
          sendPayload(
            res,
            404,
            JSON.stringify({ message: "Product not found." }),
          );

          return;
        }

        this.products = this.products.filter((item) => item.id !== product.id);
        this.record(method, fullPath, account, "deleted", 200);
        sendPayload(res, 200, JSON.stringify({ ...product, isDeleted: true }));

        return;
      }

      if (!product) {
        this.record(method, fullPath, account, "not-found", 404);
        sendPayload(
          res,
          404,
          JSON.stringify({ message: "Product not found." }),
        );

        return;
      }

      this.record(method, fullPath, account, "ok", 200);
      sendPayload(
        res,
        200,
        JSON.stringify(
          searchParams.get("select") === "reviews"
            ? { reviews: product.id === 1 ? reviews : [] }
            : { ...product, images: [product.thumbnail] },
        ),
      );

      return;
    }

    this.record(method, fullPath, account, "unhandled", 404);
    sendPayload(
      res,
      404,
      JSON.stringify({ message: `No DST route for ${method} ${pathname}.` }),
    );
  }

  private serveStatic(pathname: string, res: ServerResponse): void {
    const decoded = decodeURIComponent(pathname);
    let target = path.join(this.distDir, decoded);

    if (
      !target.startsWith(this.distDir) ||
      !existsSync(target) ||
      statSync(target).isDirectory()
    )
      target = path.join(this.distDir, "index.html");

    let cached = this.fileCache.get(target);

    if (!cached) {
      cached = {
        body: readFileSync(target),
        type: MIME.get(path.extname(target)) ?? "application/octet-stream",
      };
      this.fileCache.set(target, cached);
    }

    res.writeHead(200, { "content-type": cached.type });
    res.end(cached.body);
  }
}
