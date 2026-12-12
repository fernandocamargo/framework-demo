import type { ReactNode } from "react";

export type Props = {
  caption: string;
  children: ReactNode;
  columns: readonly string[];
};
