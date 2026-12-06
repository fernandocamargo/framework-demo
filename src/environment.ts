import { environmentVariables } from "@/hooks/framework/runtime/env";
import type { Env } from "framework";

export const entity = { id: "dummyjson" };

export const env = {
  apiUrl: environmentVariables.VITE_API_URL ?? "https://dummyjson.com",
  failuresUrl: import.meta.env.VITE_FAILURES_URL,
  mapboxToken: environmentVariables.VITE_MAPBOX_TOKEN,
} satisfies Env;

export default { entity, env };
