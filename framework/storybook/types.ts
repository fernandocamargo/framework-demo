import type { ReactNode } from "react";
import type { RouteObject } from "react-router";
import type { ESTree } from "vite";

import type { storiesOptionsSchema } from "./stories.ts";

export type Folder = {
  files: { layer: string; name: string }[];
  path: string;
  reads: {
    all: string[];
    byLayer: Record<string, string[]>;
    names: Record<string, string[]>;
  };
  sources: (() => Promise<{ default: string }>)[];
};

export type StoriesOptionsInput = typeof storiesOptionsSchema.Type;

export type StoriesOptions = Required<StoriesOptionsInput> & { docs: string };

export type StoryFile = { file: string; layer: string; name: string };

export type StoryProperty = Extract<
  ESTree.ObjectExpression["properties"][number],
  { type: "Property" }
>;

/** Each state's dotted path names the context it adds to the chart's initial context. */
export type StateExamples<Context> = Readonly<
  Record<string, { readonly context?: Partial<Context> }>
>;

export type Entry = {
  id: string;
  tags: string[];
  title: string;
  type: string;
};

export type Element = {
  folder: string;
  parentDisplay?: string;
  position: string;
  state: Record<string, string>;
  tag: string;
  values: Record<string, string>;
};

export type Observation = {
  address: string;
  elements: Element[];
  error?: string;
};

export type Difference = {
  kind: "content" | "context" | "style";
  page: string;
  position: string;
  property: string;
  story: string;
};

export type StateStory = {
  context?: object;
  id: string;
  state: string;
};

export type Props = {
  children?: ReactNode;
  initialEntries: string[];
  routes: RouteObject[];
};
