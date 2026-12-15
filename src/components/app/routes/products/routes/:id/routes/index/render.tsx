import { lazy, Suspense } from "react";

import { createFallback, load } from "./helpers/detail";

export const Detail = lazy(load);

export default ({ i18n: { close, loading } }) => (
  <Suspense fallback={createFallback(close, loading)}>
    <Detail />
  </Suspense>
);
