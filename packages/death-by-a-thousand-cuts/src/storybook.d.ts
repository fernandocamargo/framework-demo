import type { Plugin } from "vite";

export type StoriesOptionsInput = {
  cwd?: string;
  out?: string;
  root: string;
  skip?: readonly string[];
};

export type StoriesOptions = Required<StoriesOptionsInput> & {
  docs: string;
  overview: string;
};

export function resolveStoriesOptions(
  options: StoriesOptionsInput,
): StoriesOptions;

export function storiesPlugin(options: StoriesOptions): Plugin[];

export function writeStories(options: StoriesOptions): number;
