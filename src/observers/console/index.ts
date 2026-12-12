import type { Failure, Observers } from "framework";

export const formatSite = (
  folder: string | undefined,
  source: string | undefined,
) => (source ? `${folder ?? "app"}#${source}` : (folder ?? "app"));

export const log = ({
  detail: { error, folder, location, source, surface },
}: Failure) => {
  const { error: write } = console;
  const site = formatSite(folder, source);
  const suffix = location ? ` (${location})` : "";

  write(`[${surface}] ${site}${suffix}`, error);
};

export default ({ failures }: Observers) => {
  failures.addEventListener("failure", log);
};
