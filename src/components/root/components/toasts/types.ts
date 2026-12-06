import type { ReactNode } from "react";
import type { ToastRegionProps } from "react-aria-components";

export type Given = Parameters<
  Exclude<ToastRegionProps<Error>["children"], ReactNode>
>[0];
