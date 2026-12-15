import type { InMemoryFlagConfiguration as FlagConfiguration } from "@openfeature/web-sdk";

import type { FlagValues } from "framework";

import type { describe } from "./context";
import type { definitions } from "./definitions";

export type Name = keyof typeof definitions;

export type Way = Pick<
  FlagConfiguration[string],
  "contextEvaluator" | "defaultVariant"
>;

export type Context = ReturnType<typeof describe>;

export type Values = FlagValues<typeof definitions>;

export type Transport = { channel?: BroadcastChannel; window?: Window };

export type Overrides = Partial<Record<Name, string>>;
