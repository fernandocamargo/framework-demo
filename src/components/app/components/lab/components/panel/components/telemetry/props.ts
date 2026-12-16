import { env } from "@/environment";
import { DEFAULT_HOST } from "@/services/telemetry/constants";

export const resolveSinkHost = (
  key: string | undefined,
  host: string | undefined,
) => {
  if (!key) return undefined;

  try {
    return new URL(host ?? DEFAULT_HOST).host || new URL(DEFAULT_HOST).host;
  } catch {
    return new URL(DEFAULT_HOST).host;
  }
};

export default () => ({
  sinkHost: resolveSinkHost(env.posthogKey, env.posthogHost),
});
