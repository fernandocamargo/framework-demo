import { InMemoryProvider, OpenFeature } from "@openfeature/web-sdk";

import { connect as connectFlagSnapshot } from "framework/flags";

import { subscribe } from "./context";
import { definitions } from "./definitions";

export const provider = new InMemoryProvider(definitions);

export const ready = OpenFeature.setProviderAndWait(provider);

export const unsubscribe = subscribe();

export const disconnect = connectFlagSnapshot();

export const stop = () => {
  disconnect();
  unsubscribe();
};

if (import.meta.hot) import.meta.hot.dispose(stop);

export default () => provider;
