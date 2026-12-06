import type { ReactNode } from "react";

import type props from "@/components/app/routes/stock/props";

export type Props = ReturnType<typeof props>["shortest"][number] & {
  label: ReactNode;
};
