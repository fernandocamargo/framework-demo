import type { ChangeEvent } from "react";

export const chooseDeletions =
  ({ async: { serve } }) =>
  (event: ChangeEvent<HTMLSelectElement>) =>
    serve("deletions", event.target.value);

export const chooseLargeChangeAt =
  ({ async: { serve } }) =>
  (event: ChangeEvent<HTMLSelectElement>) =>
    serve("largeChangeAt", event.target.value);

export const chooseLiveMap =
  ({ async: { serve } }) =>
  (event: ChangeEvent<HTMLSelectElement>) =>
    serve("liveMap", event.target.value);

export const chooseStockCount =
  ({ async: { serve } }) =>
  (event: ChangeEvent<HTMLSelectElement>) =>
    serve("stockCount", event.target.value);
