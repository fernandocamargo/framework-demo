import type { API_HashEntry } from "storybook/internal/types";

export const render = (entry: API_HashEntry) =>
  entry.type === "story" && entry.tags.includes("canonical")
    ? entry.tags.includes("single")
      ? entry.title.split("/").at(-1)
      : "render.tsx"
    : entry.name;
