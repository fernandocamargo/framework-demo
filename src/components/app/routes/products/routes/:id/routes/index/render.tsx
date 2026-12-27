import { lazy, Suspense } from "react";

import { createFallback, load } from "./helpers/detail";

export const Detail = lazy(load);

export default ({ handlers: { close }, i18n: { close: label, loading } }) => (
  <Suspense fallback={createFallback(close, label, loading)}>
    <Detail />
  </Suspense>
);
