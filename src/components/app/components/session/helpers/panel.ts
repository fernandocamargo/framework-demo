import { lazy } from "react";

export const load = () =>
  import("@/components/app/components/session/components/panel");

export const Panel = lazy(load);
