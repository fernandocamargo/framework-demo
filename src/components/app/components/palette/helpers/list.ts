import { lazy } from "react";

export const load = () =>
  import("@/components/app/components/palette/components/list");

export const List = lazy(load);
