import { OpenFeature } from "@openfeature/web-sdk";

import { failures } from "./errors";
import { sanitize } from "./snapshot";
import type { Failure } from "./types.ts";

/** The plugin derives the evaluated values from the consumer's flag definitions. */
export const evaluate = () => ({});

export const read = () => ({
  context: OpenFeature.getContext(),
  values: evaluate(),
});

export const include = async (previous: Failure["detail"]["snapshot"]) =>
  sanitize(Object.assign({}, await previous(), { flags: read() }));

export const capture = ({ detail }: Failure) => {
  detail.snapshot = include.bind(undefined, detail.snapshot);
};

export const disconnect = () =>
  failures.removeEventListener("failure", capture, true);

export const connect = () => {
  failures.addEventListener("failure", capture, true);

  return disconnect;
};
