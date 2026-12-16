import { lazy } from "react";

export const load = () =>
  import("@/components/app/components/lab/components/panel");

export const Panel = lazy(load);
