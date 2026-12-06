import { setupServer } from "msw/node";

import describe from "@/components/app/routes/orders/components/regions/components/map/props";
import { make } from "framework/testing";

import { STYLE } from "./constants";

export const handlers = Object.values(
  import.meta.glob<Parameters<typeof setupServer>>("/src/clients/*/mocks.ts", {
    eager: true,
    import: "default",
  }),
).flat();

export async function verify() {
  const { mapStyle } = make(describe, {});
  const server = setupServer(...handlers);
  server.listen({ onUnhandledFrame: "error" });

  try {
    expect(mapStyle).toBe(STYLE);

    const response = await fetch(STYLE);

    expect(response.ok).toBe(true);
    await expect(response.json()).resolves.toEqual({
      layers: [expect.objectContaining({ type: "background" })],
      sources: {},
      version: 8,
    });
  } finally {
    server.close();
  }
}

test(
  "client mocks answer the map's default style without further network sources",
  verify,
);
