import { OpenFeature } from "@openfeature/web-sdk";

import { report } from "framework";
import { connect as connectFlagSnapshot } from "framework/flags";

import { canSync, connect, provider as flagProvider } from "./configuration";
import { subscribe } from "./context";

export const provider = flagProvider;

export const reportProviderError = (cause: unknown) => {
  report(cause, {
    folder: "clients/flags",
    handled: true,
    inline: true,
    source: "provider",
    surface: "read",
  });
};

export const stopSync = canSync(globalThis.window)
  ? connect(window, reportProviderError)
  : undefined;

export const initializeProvider = () =>
  OpenFeature.setProviderAndWait(provider).catch(reportProviderError);

export const ready = initializeProvider();

export const unsubscribe = subscribe();

export const disconnect = connectFlagSnapshot();

export const stop = () => {
  stopSync?.();
  disconnect();
  unsubscribe();
};

if (import.meta.hot) import.meta.hot.dispose(stop);

export default () => provider;
