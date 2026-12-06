import type { InMemoryFlagConfiguration as FlagConfiguration } from "@openfeature/web-sdk";

import { definitions, targetAdmins, targetModerators } from "./definitions";
import { provider } from "./index";
import type { Name, Way } from "./types";

export const configuration: FlagConfiguration = definitions;

export const ways: Record<Name, Record<string, Way>> = {
  deletions: {
    off: { contextEvaluator: undefined, defaultVariant: "off" },
    on: { contextEvaluator: undefined, defaultVariant: "on" },
  },
  largeChangeAt: {
    moderators: { contextEvaluator: targetModerators, defaultVariant: "usual" },
    soon: { contextEvaluator: undefined, defaultVariant: "soon" },
    usual: { contextEvaluator: undefined, defaultVariant: "usual" },
  },
  liveMap: {
    off: { contextEvaluator: undefined, defaultVariant: "off" },
    on: { contextEvaluator: undefined, defaultVariant: "on" },
  },
  stockCount: {
    admins: { contextEvaluator: targetAdmins, defaultVariant: "off" },
    everyone: { contextEvaluator: undefined, defaultVariant: "on" },
    nobody: { contextEvaluator: undefined, defaultVariant: "off" },
  },
};

export const matches = (
  current: FlagConfiguration[string],
  [, way]: [string, Way],
) =>
  current.defaultVariant === way.defaultVariant &&
  current.contextEvaluator === way.contextEvaluator;

export const read = (name: Name) => {
  const current = configuration[name];

  if (!current) throw new Error(`Unknown flag ${name}.`);

  return Object.entries(ways[name]).find(matches.bind(undefined, current))?.[0];
};

export const serve = async (name: Name, selected: string) => {
  const way = Object.entries(ways[name]).find(
    hasName.bind(undefined, selected),
  )?.[1];

  if (!way) throw new Error(`Unknown way ${selected} for flag ${name}.`);

  Object.assign(definitions[name], way);
  await provider.putConfiguration(configuration);
};

export const hasName = (name: string, [key]: [string, unknown]) => name === key;
