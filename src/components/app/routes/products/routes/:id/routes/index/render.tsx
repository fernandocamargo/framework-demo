import { lazy, Suspense } from "react";

import load from "./helpers/detail";

export const Detail = lazy(load);

export default () => (
  <Suspense>
    <Detail />
  </Suspense>
);
