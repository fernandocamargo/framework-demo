import { lazy } from "react";

export const load = () =>
  import("@/components/app/components/flags/components/panel");

export const Panel = lazy(load);
