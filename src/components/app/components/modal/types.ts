import type { ReactNode } from "react";

export type Props = {
  children?: ((intent: EventTarget) => ReactNode) | ReactNode;
  label?: string;
  labelledBy?: string;
  onDismiss?: () => void;
  pathname: string;
  role?: "alertdialog" | "dialog";
};
