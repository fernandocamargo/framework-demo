import type { ReactNode } from "react";

import type props from "@/components/app/routes/stock/props";

export type Props = Omit<ReturnType<typeof props>["figures"][number], "key"> & {
  label: ReactNode;
};
