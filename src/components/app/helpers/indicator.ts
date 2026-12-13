import { createElement } from "react";

import type { ActivityFilter, ActivitySnapshot } from "framework";

export const GLOBAL_ACTIVITY: ActivityFilter = { live: false };

export const renderActivity = ({ busy }: ActivitySnapshot) =>
  createElement("span", {
    "aria-busy": busy ? true : undefined,
    hidden: true,
  });
