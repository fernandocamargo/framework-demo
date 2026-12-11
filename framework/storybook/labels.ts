import type { API_HashEntry } from "storybook/internal/types";

export const display = (label: string | undefined) =>
  label === "splat"
    ? "*"
    : label && /^(?:literal-)+splat$/.test(label)
      ? label.slice("literal-".length)
      : label;

export const render = (entry: API_HashEntry) =>
  entry.type === "story" && entry.tags.includes("canonical")
    ? entry.tags.includes("single")
      ? display(entry.title.split("/").at(-1))
      : "render.tsx"
    : display(entry.name);
