import { failures, toasts } from "framework";
import type { Failure } from "framework";
import { make } from "framework/testing";

import { fail } from "./handlers";
import { fail as failWebgl } from "./helpers/events";
import { includes, render } from "./helpers/markers";
import { supports } from "./helpers/support";
import mocks from "./mocks";

afterEach(vi.unstubAllGlobals);

test("circles exclude empty states and missing coordinates", () => {
  const texas = mocks.typical.tiles[0];

  if (!texas) throw new Error("Missing Texas fixture.");

  expect(includes(texas)).toBe(true);
  expect(includes({ ...texas, orders: 0 })).toBe(false);
  expect(includes({ ...texas, lat: null })).toBe(false);
  expect(includes({ ...texas, lng: null })).toBe(false);

  const marker = render(
    "?tag=one&tag=two&region=TX",
    "TX",
    () => "Texas, 3 orders",
    texas,
  );

  expect(marker).toMatchObject({
    props: {
      children: {
        props: {
          "aria-current": "true",
          style: { width: 14 * Math.sqrt(3) },
          tabIndex: 0,
          to: "/orders?tag=one&tag=two",
        },
      },
      latitude: texas.lat,
      longitude: texas.lng,
    },
  });
});

test("WebGL 2 support includes denied contexts and non-browser rendering", () => {
  const getContext = vi.fn<() => null | object>().mockReturnValue({});
  vi.stubGlobal("document", {
    createElement: vi
      .fn<() => { getContext: typeof getContext }>()
      .mockReturnValue({ getContext }),
  });

  expect(supports()).toBe(true);
  expect(getContext).toHaveBeenCalledWith("webgl2");
  getContext.mockReturnValue(null);
  expect(supports()).toBe(false);
  getContext.mockImplementation(() => {
    throw new Error("Context denied.");
  });
  expect(supports()).toBe(false);
  vi.stubGlobal("document", undefined);
  expect(supports()).toBe(false);
});

export function verifyMapErrorReporting() {
  const send = vi.fn<(event: { type: "fail" | "load" }) => void>();
  const receive = vi.fn<(event: Failure) => void>();
  const handler = make(fail, { state: { send } });
  const cause = new Error("Style JSON unavailable");

  failures.addEventListener("failure", receive);

  try {
    handler({ error: cause, target: null });
    failWebgl(send);
    expect(send).toHaveBeenCalledTimes(2);
    expect(receive).toHaveBeenCalledTimes(2);
    expect(receive.mock.calls[0]?.[0].detail).toMatchObject({
      error: cause,
      folder: "components/app/routes/orders/components/regions/components/map",
      handled: true,
      inline: true,
      source: "maplibre",
      surface: "resource",
    });
    expect(receive.mock.calls[1]?.[0].detail).toMatchObject({
      folder: "components/app/routes/orders/components/regions/components/map",
      handled: true,
      inline: true,
      source: "webglcontextlost",
      surface: "resource",
    });
    expect(receive.mock.calls[1]?.[0].detail.error.message).toBe(
      "WebGL context lost",
    );
    expect(toasts.visibleToasts).toHaveLength(0);
  } finally {
    failures.removeEventListener("failure", receive);
    toasts.clear();
  }
}

test(
  "map errors report through the failure pipeline before falling back",
  verifyMapErrorReporting,
);
