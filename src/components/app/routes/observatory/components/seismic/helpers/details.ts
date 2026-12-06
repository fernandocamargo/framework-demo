import type { Formats } from "@/components/app/routes/observatory/components/seismic/types";
import type { Quake } from "@/services/earthquakes/types";

/** The figures of the earthquake shown, formatted for the reader's language. */
export const describeQuake = (
  { depth, lat, lon, magnitude, region, revised, time }: Quake,
  { clock, locale, number }: Formats,
) => ({
  coordinates: `${number(lat, 3)}°, ${number(lon, 3)}°`,
  depth: number(depth),
  magnitude: number(magnitude),
  origin: { clock: clock(time), date: new Date(time).toISOString() },
  region: region.toLocaleLowerCase(locale),
  revised: { clock: clock(revised), date: new Date(revised).toISOString() },
});
