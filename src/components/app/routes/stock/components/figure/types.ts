import type { ReactNode } from "react";

import type { Report } from "@/components/app/routes/stock/types";

export type Props = Omit<Report["figures"][number], "key"> & {
  label: ReactNode;
};
