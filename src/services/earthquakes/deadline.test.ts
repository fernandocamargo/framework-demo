import emsc from "@/clients/emsc";
import { catalogue, describe } from "@/clients/emsc/fixtures";
import { make } from "framework/testing";

import { REQUEST_MS } from "./constants";
import { detail, recent } from "./index";

test.each(["recent", "detail"] as const)(
  "%s retains its combined deadline and observes both sources",
  async (operation) => {
    for (const source of ["caller", "timer"] as const) {
      const caller = new AbortController();
      const timer = new AbortController();

      const timeout = vi
        .spyOn(AbortSignal, "timeout")
        .mockReturnValue(timer.signal);

      const client = emsc();

      const response = Promise.withResolvers<unknown>();
      const get = vi.spyOn(client, "get").mockReturnValueOnce(response.promise);
      const injection = { clients: { emsc: client } };

      try {
        const request =
          operation === "recent"
            ? make(recent, injection)(caller.signal)
            : make(detail, injection)("ridge", caller.signal);

        const combined = get.mock.calls[0]?.[2]?.signal;

        expect(timeout).toHaveBeenCalledWith(REQUEST_MS);
        expect(combined).toBeInstanceOf(AbortSignal);
        expect(combined).not.toBe(caller.signal);
        expect(combined).not.toBe(timer.signal);
        expect(combined?.aborted).toBe(false);
        const aborted = source === "caller" ? caller : timer;
        aborted.abort();
        expect(combined?.reason).toBe(aborted.signal.reason);
        response.resolve(
          operation === "recent" ? catalogue : describe("ridge"),
        );
        await expect(request).rejects.toBe(aborted.signal.reason);
      } finally {
        timeout.mockRestore();
      }
    }
  },
);
