import { expect, test, vi } from "vitest";

import { env } from "@/environment";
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
    report(new Error("Beacon proof"), { surface: "write" });
    expect(sendBeacon).toHaveBeenCalledTimes(1);
    const [url, body] = sendBeacon.mock.calls[0] ?? [];
    expect(url).toBe(env.failuresUrl);
    expect(JSON.parse(body ?? "{}")).toMatchObject({
      error: { message: "Beacon proof" },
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
