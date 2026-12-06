import {
  BASE_URL,
  EVENTS_PATH,
  SOCKET_URL,
} from "../src/clients/emsc/constants.ts";
import { HSL_SOCKET } from "../src/clients/hsl/constants.ts";

const feature = (id, region, magnitude) => ({
  id,
  properties: {
    depth: 19,
    flynn_region: region,
    lastupdate: "2026-11-23T10:00:00Z",
    lat: -21.1,
    lon: -68.1,
    mag: magnitude,
    time: "2026-11-23T09:30:00Z",
  },
});

const ridge = feature("ridge", "Pacific Ridge", 4.6);
const coast = feature("coast", "California Coast", 3.7);
const newest = "2026-11-23T10:02:00Z";

export const mockMaps = async (page) => {
  let connection;

  await page.routeWebSocket(HSL_SOCKET, () => {});
  await page.routeWebSocket(SOCKET_URL, (socket) => {
    connection = socket;
  });
  await page.route(
    (url) => url.origin === BASE_URL && url.pathname === EVENTS_PATH,
    (route) => {
      const id = new URL(route.request().url()).searchParams.get("eventid");

      return route.fulfill({
        headers: { "access-control-allow-origin": "*" },
        json: id
          ? {
              properties: {
                origins: {
                  features: [
                    {
                      properties: {
                        arrivals: [
                          {
                            datetime: "2026-11-23T09:30:08Z",
                            id,
                            phase: "P",
                            sta: id === "ridge" ? "PAC" : "CAL",
                          },
                        ],
                      },
                    },
                  ],
                },
              },
            }
          : { features: [ridge, coast] },
      });
    },
  );

  return async (properties) => {
    if (!connection) throw new Error("The seismic socket did not open.");

    connection.send(
      JSON.stringify({
        action: "update",
        data: { ...coast, properties: { ...coast.properties, ...properties } },
      }),
    );
    await page.waitForTimeout(100);
  };
};

const coastButton = (page) =>
  page.getByRole("button", { name: /M 3\.7 California Coast/i });

export const MAP_STEPS = [
  {
    act: (page, base) => page.goto(base + "/observatory"),
    check: async (page) =>
      (await page.getByRole("rowheader", { name: "PAC" }).isVisible()) &&
      (await page.getByText("WebSocket live", { exact: true }).isVisible()),
    name: "open Maps",
  },
  {
    act: (_page, _base, update) => update({ depth: 24, lastupdate: newest }),
    check: (page) => coastButton(page).isVisible(),
    name: "update unselected quake metadata",
  },
  {
    act: (_page, _base, update) =>
      update({ lastupdate: "2026-11-23T10:01:00Z", mag: 8 }),
    check: (page) => coastButton(page).isVisible(),
    name: "ignore older quake data",
  },
  {
    act: (page) => coastButton(page).click(),
    check: async (page) =>
      (await page.getByText("24 km", { exact: true }).isVisible()) &&
      (await page
        .locator('time[datetime="' + newest.replace("Z", ".000Z") + '"]')
        .isVisible()) &&
      (await page.getByRole("rowheader", { name: "CAL" }).isVisible()),
    name: "select the revised quake",
    render: "components/app/routes/observatory/components/seismic",
  },
];

// A first visit in another locale and skin: the station row reads no messages.
export const MAP_COLD = {
  act: (page, base) => page.goto(base + "/observatory"),
  check: (page) => page.getByRole("rowheader", { name: "PAC" }).isVisible(),
  name: "open Maps",
};
