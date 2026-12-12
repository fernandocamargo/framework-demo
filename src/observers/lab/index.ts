import { record } from "@/store/slices/lab/helpers/session";
import type { Failure, Observers } from "framework";

export const formatSite = (
  folder: string | undefined,
  source: string | undefined,
) => (source ? `${folder ?? "app"}#${source}` : (folder ?? "app"));

export const log = ({
  detail: { error, folder, location, source, surface },
}: Failure) => {
  const site = formatSite(folder, source);
  const suffix = location ? ` (${location})` : "";

  record("failed", `[${surface}] ${site}: ${error.message}${suffix}`);
};

export default ({ failures }: Observers) => {
  failures.addEventListener("failure", log);
};
