import type { Action } from "@reduxjs/toolkit";
import { queryOptions } from "@tanstack/react-query";
import { Predicate } from "effect";
import { REHYDRATE } from "redux-persist";

import { report } from "./errors.ts";
import { queries } from "./queries.ts";
import { isBootstrapped, listener, store } from "./session.ts";
import { install } from "./style.ts";
import type {
  FlatSession,
  SkinEntry,
  SkinLoaders,
  SkinModule,
} from "./types.ts";

export const readSkin = (state: FlatSession) =>
  Predicate.hasProperty(state, "settings/style/skin") &&
  Predicate.isString(state["settings/style/skin"])
    ? state["settings/style/skin"]
    : undefined;

export const hasSkinReady = (
  action: Action,
  state: FlatSession,
  previous: FlatSession,
) => action.type === REHYDRATE || readSkin(state) !== readSkin(previous);

export const resolveSkin = (loaders: SkinLoaders, state: FlatSession) => {
  const name = readSkin(state);

  if (name && Object.hasOwn(loaders, name)) return name;

  return Object.hasOwn(loaders, "default") ? "default" : undefined;
};

export const skinKey = (path: string, name: string) =>
  ["framework", "skin", path, name] as const;

export const decideSkinStaleTime = (entry: { state: { data: unknown } }) =>
  Predicate.hasProperty(entry.state.data, "fallback") ? 0 : Infinity;

export const installSkin = (
  path: string,
  scope: string,
  name: string,
  module: SkinModule,
) => {
  install({
    path,
    rules: `${scope} {\n${module.default()}\n}`,
    skin: name,
  });
};

export const loadSkinModule = async (
  path: string,
  scope: string,
  loaders: SkinLoaders,
  target: string,
): Promise<SkinEntry> => {
  const loader = loaders[target];

  if (!loader) return { fallback: true };

  try {
    const module = await loader();

    if (resolveSkin(loaders, store.getState()) === target)
      installSkin(path, scope, target, module);

    return { module };
  } catch (cause) {
    report(cause, {
      folder: path,
      handled: true,
      inline: true,
      source: `skin:${target}`,
      surface: "resource",
    });

    return { fallback: true };
  }
};

export const skinQuery = (
  path: string,
  scope: string,
  loaders: SkinLoaders,
  target: string,
) =>
  queryOptions({
    queryFn: loadSkinModule.bind(undefined, path, scope, loaders, target),
    queryKey: skinKey(path, target),
    retry: false,
    staleTime: decideSkinStaleTime,
  });

export const switchRegisteredSkin = (
  path: string,
  scope: string,
  loaders: SkinLoaders,
) => {
  const state = store.getState();
  const target = resolveSkin(loaders, state);

  if (!target) {
    install({ path, rules: "", skin: readSkin(state) ?? "default" });

    return;
  }

  const cached = queries.getQueryData<SkinEntry>(skinKey(path, target));

  if (cached?.module) {
    installSkin(path, scope, target, cached.module);

    return;
  }

  void queries.ensureQueryData(skinQuery(path, scope, loaders, target));
};

export const resolveUpdatedSkin = (module: SkinModule) =>
  Promise.resolve(module);

export const refreshSkin = (
  path: string,
  scope: string,
  loaders: SkinLoaders,
  name: string,
  module: SkinModule,
) => {
  loaders[name] = resolveUpdatedSkin.bind(undefined, module);
  queries.setQueryData<SkinEntry>(skinKey(path, name), { module });

  if (resolveSkin(loaders, store.getState()) === name)
    installSkin(path, scope, name, module);
};

export const skinEvents = new globalThis.EventTarget();

export const dispatchSkinChange = () => {
  skinEvents.dispatchEvent(new globalThis.Event("change"));
};

listener.startListening({
  effect: dispatchSkinChange,
  predicate: hasSkinReady,
});

export const unfollowSkin = (switcher: () => void) => {
  skinEvents.removeEventListener("change", switcher);
};

export const followSkins = (
  path: string,
  scope: string,
  loaders: SkinLoaders,
) => {
  const switcher = switchRegisteredSkin.bind(undefined, path, scope, loaders);

  skinEvents.addEventListener("change", switcher);

  if (isBootstrapped()) switcher();

  return unfollowSkin.bind(undefined, switcher);
};
