import { store } from "framework-typescript-plugin/runtime/session.ts";

import initialize from "@/store/slices/lab/settings";
import type { Entry } from "@/store/slices/lab/types";

// Transport and cache callbacks read the existing Redux session outside React.
export const read = () => {
  const state = store.getState();

  return {
    entries: state["lab/entries"] ?? [],
    settings: state["lab/settings"] ?? initialize(),
  };
};

export const expire = () =>
  store.dispatch({ payload: { expired: true }, type: "lab/settings/change" });

export const restore = () =>
  store.dispatch({ payload: { expired: false }, type: "lab/settings/change" });

export const record = (kind: Entry["kind"], text: string) => {
  store.dispatch({
    payload: { at: Date.now(), id: crypto.randomUUID(), kind, text },
    type: "lab/entries/append",
  });
};
