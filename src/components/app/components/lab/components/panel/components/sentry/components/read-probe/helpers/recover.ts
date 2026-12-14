import { disarmReadProbe } from "@/services/lab/helpers/probe";

export const recover = (
  onReset: () => void,
  resetErrorBoundary: () => void,
) => {
  disarmReadProbe();
  onReset();
  resetErrorBoundary();
};
