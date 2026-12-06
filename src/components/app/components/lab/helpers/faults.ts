import type { Settings } from "@/store/slices/lab/types";

export const count = ({ failureRate, force, latency, offline }: Settings) =>
  [failureRate > 0, force !== 0, latency > 0, offline].filter(Boolean).length;
