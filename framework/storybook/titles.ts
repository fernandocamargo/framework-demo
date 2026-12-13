import type { FolderGroup } from "./types.ts";

export const isSplatTitleCollision = (segment: string) =>
  segment === "splat" || /^(?:literal-)+splat$/.test(segment);

/**
 * A Storybook title segment: `*` sanitizes to an empty ID in Storybook's sidebar (`titleToPath`),
 * so catch-all folders use `splat` and literal `splat` siblings add a `literal-` prefix to avoid
 * collisions. `labels.ts` restores `*` and `splat` for display in the sidebar.
 */
export const titleSegment = (segment: string) =>
  segment === "*"
    ? "splat"
    : isSplatTitleCollision(segment)
      ? `literal-${segment}`
      : segment;

export const isGlue = (segment: string, index: number, segments: string[]) =>
  index > 0 &&
  index < segments.length - 1 &&
  (segment === "components" || segment === "routes");

export const stripGlue = (segments: string[]) => segments.filter(isKeptSegment);

export const isKeptSegment = (
  segment: string,
  index: number,
  segments: string[],
) => !isGlue(segment, index, segments);

export const folderGroup = (folder: string): FolderGroup => {
  const parts = folder.split("/");

  if (parts[0] !== "components") return "Components";

  if (parts[1] === "app" && parts[2] === "routes" && parts.length > 3)
    return "Pages";

  if (parts[1] === "root" || parts[1] === "app") return "Shell";

  return "Components";
};

/**
 * Maps a component folder path (such as `components/app/routes/products/components/create-link`)
 * to a shallow, human-oriented Storybook title (`Pages/products/create-link`) without structural
 * `/components/` or `/routes/` directory noise while preserving collision safety.
 */
export const titleOf = (folder: string) => {
  const parts = folder.split("/").map(titleSegment);

  if (parts[0] !== "components") return parts.join("/");

  const rest = parts.slice(1);

  if (rest[0] === "app" && rest[1] === "routes" && rest.length > 2)
    return ["Pages", ...stripGlue(rest.slice(2))].join("/");

  if (rest[0] === "app" && rest[1] === "components" && rest.length > 2)
    return ["Shell", ...stripGlue(rest.slice(2))].join("/");

  if (rest[0] === "app") return "Shell/app";

  if (rest[0] === "root")
    return ["Shell", "root", ...stripGlue(rest.slice(2))].join("/");

  return ["Components", ...stripGlue(rest)].join("/");
};

export const displaySegment = (label: string | undefined) =>
  label === "splat"
    ? "*"
    : label && /^(?:literal-)+splat$/.test(label)
      ? label.slice("literal-".length)
      : label;

export const splitWord = (_match: string, left: string, right: string) =>
  `${left} ${right.toLowerCase()}`;

export const humanizeSegment = (segment: string | undefined) => {
  const shown = displaySegment(segment);

  if (!shown) return shown;

  if (shown === "*" || shown.startsWith(":")) return shown;

  const spaced = shown
    .replaceAll(/([a-z0-9])([A-Z])(?=[a-z])/g, splitWord)
    .replaceAll(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replaceAll("-", " ")
    .replaceAll(".", " · ");

  return `${spaced.charAt(0).toUpperCase()}${spaced.slice(1)}`;
};

export const humanizeStoryName = (name: string | undefined) => {
  if (!name) return name;

  if (name === "index") return "Default";

  return humanizeSegment(name);
};

export const displayTitle = (title: string) =>
  title.split("/").map(humanizeSegment).join(" / ");

export const LEGACY_STORY_PATH = /^\/(story|docs)\/(components-[^/?#]+)$/;

export const stripLegacyGlue = (id: string) =>
  id.replaceAll(/-(?:components|routes)(?=-)/g, "");

/** Maps pre-redesign `components-*` Storybook `?path=` values to their current `Pages` / `Shell` / `Components` IDs. */
export const migrateLegacyPath = (value: string): string | undefined => {
  const match = LEGACY_STORY_PATH.exec(value);

  if (!match) return undefined;

  const [, mode, id] = match;

  if (!mode || !id) return undefined;

  const separator = id.indexOf("--");
  const titlePart = separator === -1 ? id : id.slice(0, separator);
  const storyPart = separator === -1 ? "" : id.slice(separator);

  let next: string;

  if (titlePart.startsWith("components-app-routes-"))
    next = `pages-${stripLegacyGlue(titlePart.slice("components-app-routes-".length))}`;
  else if (titlePart.startsWith("components-app-components-"))
    next = `shell-${stripLegacyGlue(titlePart.slice("components-app-components-".length))}`;
  else if (titlePart === "components-app") next = "shell-app";
  else if (titlePart === "components-root") next = "shell-root";
  else if (titlePart.startsWith("components-root-"))
    next = `shell-root-${stripLegacyGlue(titlePart.slice("components-root-".length))}`;
  else next = stripLegacyGlue(titlePart);

  return next === titlePart ? undefined : `/${mode}/${next}${storyPart}`;
};
