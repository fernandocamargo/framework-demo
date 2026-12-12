import { InMemoryProvider, OpenFeature } from "@openfeature/web-sdk";

import { report } from "framework";
import { connect as connectFlagSnapshot } from "framework/flags";

import { subscribe } from "./context";
import { definitions } from "./definitions";

export const reportProviderError = (cause: unknown) => {
  report(cause, {
    folder: "clients/flags",
    handled: true,
    inline: true,
    source: "provider",
    surface: "read",
  });
};

export const provider = new InMemoryProvider(definitions);

export const initializeProvider = () =>
  OpenFeature.setProviderAndWait(provider).catch(reportProviderError);

export const ready = initializeProvider();

export const unsubscribe = subscribe();

export const disconnect = connectFlagSnapshot();

export const stop = () => {
  disconnect();
  unsubscribe();
};

if (import.meta.hot) import.meta.hot.dispose(stop);

export default () => provider;
