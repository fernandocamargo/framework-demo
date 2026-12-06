import type { ChangeEvent } from "react";

import { close as collapse } from "./helpers/disclosure";

export const close = ({ disclosure }) => collapse.bind(undefined, disclosure);

export const chooseLatency =
  ({ change }) =>
  (event: ChangeEvent<HTMLInputElement>) =>
    change({ latency: event.currentTarget.valueAsNumber });

export const chooseFailures =
  ({ change }) =>
  (event: ChangeEvent<HTMLInputElement>) =>
    change({ failureRate: event.currentTarget.valueAsNumber / 100 });

export const chooseStatus =
  ({ change }) =>
  (event: ChangeEvent<HTMLInputElement>) => {
    const force = Number(event.currentTarget.value);

    if (force !== 0 && force !== 429 && force !== 500)
      throw new Error("Invalid forced status.");

    return change({ force });
  };

export const chooseLifetime =
  ({ change }) =>
  (event: ChangeEvent<HTMLInputElement>) =>
    change({ tokenMinutes: Number(event.currentTarget.value) });

export const chooseOffline =
  ({ change }) =>
  (event: ChangeEvent<HTMLInputElement>) =>
    change({ offline: event.currentTarget.checked });

export const forget =
  ({ async: { forget } }) =>
  () =>
    forget();

export const expire =
  ({ async: { expire } }) =>
  () =>
    expire();

export const revoke =
  ({ async: { revoke } }) =>
  () =>
    revoke();

export const sellOut =
  ({ async: { sellOut }, product }) =>
  () =>
    product === undefined ? undefined : sellOut(product);
