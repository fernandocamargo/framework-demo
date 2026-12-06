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
          tabIndex: -1,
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
