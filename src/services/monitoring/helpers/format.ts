export const formatSite = (
  folder: string | undefined,
  source: string | undefined,
) => (source ? `${folder ?? "app"}#${source}` : (folder ?? "app"));

export const formatLocation = (location: string | undefined) =>
  location ? ` (${location})` : "";
