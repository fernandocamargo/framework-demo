import type { NavigateFunction } from "react-router";

import { ADDRESS } from "@/components/app/components/tour/constants";

export const open = (navigate: NavigateFunction) =>
  navigate(ADDRESS, { preventScrollReset: true });
