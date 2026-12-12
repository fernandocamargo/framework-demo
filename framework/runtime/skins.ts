import type { Action } from "@reduxjs/toolkit";
import { Predicate } from "effect";

import { listener, store } from "./session.ts";
import { install } from "./style.ts";
import type { FlatSession, SkinModule } from "./types.ts";

export const readSkin = (state: FlatSession) =>
  Predicate.hasProperty(state, "settings/style/skin") &&
  Predicate.isString(state["settings/style/skin"])
    ? state["settings/style/skin"]
    : undefined;

export const hasChangedSkin = (
  _action: Action,
  state: FlatSession,
  previous: FlatSession,
) => readSkin(state) !== readSkin(previous);

export const resolveSkin = (
  skins: Record<string, SkinModule>,
  state: FlatSession,
) => {
  const name = readSkin(state);

  if (name && Object.hasOwn(skins, name)) return name;

  return Object.hasOwn(skins, "default") ? "default" : undefined;
};

export const switchRegisteredSkin = (
  path: string,
  scope: string,
  skins: Record<string, SkinModule>,
) => {
  const name = resolveSkin(skins, store.getState());
  const module = name ? skins[name] : undefined;

  install({
    path,
    rules: module ? `${scope} {\n${module.default()}\n}` : "",
    skin: name ?? "default",
  });
};

export const followSkins = (
  path: string,
  scope: string,
  skins: Record<string, SkinModule>,
) => {
  const switcher = switchRegisteredSkin.bind(undefined, path, scope, skins);

  listener.startListening({ effect: switcher, predicate: hasChangedSkin });
  switcher();
};
