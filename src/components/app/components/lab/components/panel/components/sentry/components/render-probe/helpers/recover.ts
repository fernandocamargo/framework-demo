import { disarmRenderProbe } from "@/services/lab/helpers/probe";

export const recover = (
  onReset: () => void,
  resetErrorBoundary: () => void,
) => {
  disarmRenderProbe();
  onReset();
  resetErrorBoundary();
};
