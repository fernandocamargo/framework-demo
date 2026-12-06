import type { Coordinates } from "./types";

export default ({ env: { mapboxToken } }) => ({
  satellite: ({ lat, lon }: Coordinates) => {
    if (!mapboxToken?.startsWith("pk.")) return undefined;

    const latitude = Math.max(-85, Math.min(85, lat));

    const camera = `${lon.toFixed(4)},${latitude.toFixed(4)},7`;

    const url = new URL(
      `https://api.mapbox.com/styles/v1/mapbox/satellite-v9/static/${camera}/800x380@2x`,
    );

    url.searchParams.set("access_token", mapboxToken);

    return url.href;
  },
});
