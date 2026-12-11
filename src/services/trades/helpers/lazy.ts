import type { Trade } from "@/services/trades/types";

export const load = () =>
  Promise.all([import("@/helpers/feed"), import("./feed")]);

export async function* open(
  subscribe: (receive: (text: string) => void) => () => void,
  signal: AbortSignal,
): AsyncGenerator<Trade[]> {
  signal.throwIfAborted();
  yield [];

  const [{ iterate }, { stream }] = await load();

  if (signal.aborted) return;

  yield* iterate(stream(subscribe), signal);
}
