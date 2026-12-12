import { expect, test, vi } from "vitest";

import { env } from "@/environment";
import { HttpError } from "@/helpers/http";
import observeBeacon, { send } from "@/observers/beacon/index.ts";
import observeConsole, {
  log as logConsole,
} from "@/observers/console/index.ts";
import observeLab, { log as logLab } from "@/observers/lab/index.ts";
import { read } from "@/store/slices/lab/helpers/session";
import { failures, report, toasts } from "framework";

export const ignore = () => undefined;

export function verify() {
  const consoleError = vi.spyOn(console, "error").mockImplementation(ignore);

  const sendBeacon = vi
    .fn<(address: string, body: string) => boolean>()
    .mockReturnValue(true);

  const address = env.failuresUrl;
  vi.stubGlobal("navigator", { sendBeacon });
  observeConsole({ failures });
  observeLab({ failures });
  observeBeacon({ failures });

  try {
    env.failuresUrl = undefined;
    const first = new Error("Observer proof");
    report(first, { folder: "components/example", surface: "read" });
    expect(consoleError).toHaveBeenCalledExactlyOnceWith(
      "[read] components/example",
      first,
    );
    expect(read().entries[0]?.text).toBe(
      "[read] components/example: Observer proof",
    );
    expect(sendBeacon).not.toHaveBeenCalled();
    env.failuresUrl = "https://example.test/failures";

    const cause = new HttpError(500, "Server failed", {
      method: "PATCH",
      path: "/api/products/1",
    });

    const wrapped = new Error("Beacon proof", { cause });

    report(wrapped, {
      folder: "components/stock",
      inline: false,
      location: "app.js:12:4",
      source: "services/products.setStock",
      status: 500,
      statusText: "Internal Server Error",
      surface: "write",
    });
    expect(consoleError).toHaveBeenLastCalledWith(
      "[write] components/stock#services/products.setStock (app.js:12:4)",
      wrapped,
    );
    expect(read().entries[0]?.text).toBe(
      "[write] components/stock#services/products.setStock: Beacon proof (app.js:12:4)",
    );
    expect(sendBeacon).toHaveBeenCalledTimes(1);
    const [url, body] = sendBeacon.mock.calls[0] ?? [];
    expect(url).toBe(env.failuresUrl);
    expect(JSON.parse(body ?? "{}")).toMatchObject({
      error: {
        cause: {
          message: "Server failed",
          method: "PATCH",
          name: "HttpError",
          path: "/api/products/1",
          status: 500,
        },
        message: "Beacon proof",
      },
      folder: "components/stock",
      inline: false,
      location: "app.js:12:4",
      source: "services/products.setStock",
      status: 500,
      statusText: "Internal Server Error",
      surface: "write",
    });
  } finally {
    failures.removeEventListener("failure", logConsole);
    failures.removeEventListener("failure", logLab);
    failures.removeEventListener("failure", send);
    env.failuresUrl = address;
    consoleError.mockRestore();
    vi.unstubAllGlobals();
    toasts.clear();
  }
}

test(
  "consumer observers log to console and lab and send only to a configured beacon",
  verify,
);
