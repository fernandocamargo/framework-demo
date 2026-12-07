import type { ReactNode } from "react";

export type Props = {
  message: ReactNode;
  onRetry: () => void;
  retryLabel: ReactNode;
  title: ReactNode;
};
