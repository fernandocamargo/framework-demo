import type {
  EvaluationContext,
  InMemoryFlagConfiguration as FlagConfiguration,
} from "@openfeature/web-sdk";

import type { Values } from "./types";

export const targetModerators = ({ role }: EvaluationContext) =>
  role === "moderator" ? "soon" : "usual";

export const targetAdmins = ({ role }: EvaluationContext) =>
  role === "admin" ? "on" : "off";

export const definitions = {
  deletions: {
    defaultVariant: "on",
    disabled: false,
    variants: { off: false, on: true },
  },
  largeChangeAt: {
    contextEvaluator: targetModerators,
    defaultVariant: "usual",
    disabled: false,
    variants: { soon: 10, usual: 50 },
  },
  liveMap: {
    defaultVariant: "off",
    disabled: false,
    variants: { off: false, on: true },
  },
  stockCount: {
    contextEvaluator: targetAdmins,
    defaultVariant: "off",
    disabled: false,
    variants: { off: false, on: true },
  },
} satisfies FlagConfiguration;

export const fallbacks = {
  deletions: true,
  largeChangeAt: 50,
  liveMap: true,
  stockCount: false,
} satisfies Values;
