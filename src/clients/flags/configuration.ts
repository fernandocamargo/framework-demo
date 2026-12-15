import type { InMemoryFlagConfiguration as FlagConfiguration } from "@openfeature/web-sdk";
import { InMemoryProvider } from "@openfeature/web-sdk";
import { Predicate } from "effect";

import { definitions, targetAdmins, targetModerators } from "./definitions";
import type { Name, Overrides, Transport, Way } from "./types";

export const configuration: FlagConfiguration = { ...definitions };

export const provider = new InMemoryProvider(configuration);

export const storageKey = "stockroom-flags";

export const transport: Transport = {};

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
  const way = findWay(name, selected);

  if (!way) throw new Error(`Unknown way ${selected} for flag ${name}.`);

  configuration[name] = { ...definitions[name], ...way };
  await provider.putConfiguration(configuration);

  if (transport.window) publish(transport.window, name, selected);
};

export const hasName = (name: string, [key]: [string, unknown]) => name === key;

export const isName = (name: string): name is Name => Object.hasOwn(ways, name);

export const findWay = (name: Name, selected: string) =>
  Object.entries(ways[name]).find(hasName.bind(undefined, selected))?.[1];

export const parse = (source: string): Overrides => {
  const value: unknown = JSON.parse(source);
  const overrides: Overrides = {};

  if (!Predicate.isObject(value)) return overrides;

  for (const [name, selected] of Object.entries(value))
    if (isName(name) && Predicate.isString(selected) && findWay(name, selected))
      overrides[name] = selected;

  return overrides;
};

export const stored = (browser: Window) => {
  try {
    return parse(browser.localStorage.getItem(storageKey) ?? "{}");
  } catch {
    return undefined;
  }
};

export const publish = (browser: Window, name: Name, selected: string) => {
  const change = { [name]: selected };
  let message: string | undefined;

  try {
    browser.localStorage.setItem(
      storageKey,
      JSON.stringify({ ...stored(browser), ...change }),
    );
  } catch {
    message = JSON.stringify(change);
  }

  transport.channel?.postMessage(message);
};

export const apply = async (overrides?: Overrides) => {
  let changed = false;

  for (const [name, selected] of Object.entries(overrides ?? {})) {
    if (!isName(name) || selected === read(name)) continue;

    const way = findWay(name, selected);

    if (!way) continue;

    configuration[name] = { ...definitions[name], ...way };
    changed = true;
  }

  if (changed) await provider.putConfiguration(configuration);
};

export const canSync = (browser?: Window) =>
  Boolean(
    browser &&
    import.meta.env.MODE !== "test" &&
    !import.meta.env.VITE_STORYBOOK_SESSION &&
    !("__STORYBOOK_PREVIEW__" in browser),
  );

export const connect = (browser: Window, onError: (cause: unknown) => void) => {
  const channel =
    globalThis.BroadcastChannel && new BroadcastChannel(storageKey);

  const refresh = () => void apply(stored(browser)).catch(onError);

  const receive = async ({ data }: MessageEvent) => {
    if (Predicate.isString(data)) await apply(parse(data));
    else refresh();
  };

  const onMessage = (event: MessageEvent) => void receive(event).catch(onError);

  const onStorage = ({ key }: StorageEvent) => {
    if (key === storageKey) refresh();
  };

  transport.channel = channel;
  transport.window = browser;
  channel?.addEventListener("message", onMessage);
  browser.addEventListener("storage", onStorage);
  refresh();

  return () => {
    channel?.close();
    browser.removeEventListener("storage", onStorage);
    transport.channel = undefined;
    transport.window = undefined;
  };
};
