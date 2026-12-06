import { REQUEST_MS } from "@/services/earthquakes/constants";

export const createDeadline = (signal?: AbortSignal) => {
  const timer = AbortSignal.timeout(REQUEST_MS);

  return signal ? AbortSignal.any([signal, timer]) : timer;
};
