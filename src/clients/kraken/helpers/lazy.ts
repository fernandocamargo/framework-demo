import type { SubscriptionState } from "@/clients/kraken/types";
import { report } from "framework";

export const ignore = () => undefined;

export const reportLoadError = (cause: unknown) => {
  report(cause, {
    folder: "clients/kraken",
    handled: true,
    inline: true,
    source: "import",
    surface: "resource",
  });
};

export const load = () => import("./socket");

export const attach = (
  state: SubscriptionState,
  receive: (text: string) => void,
  { subscribe: start }: Awaited<ReturnType<typeof load>>,
) => {
  if (!state.active) return;

  state.stop = start(receive);
};

export const detach = (state: SubscriptionState) => {
  state.active = false;
  state.stop();
};

export const subscribe = (receive: (text: string) => void) => {
  const state: SubscriptionState = { active: true, stop: ignore };
  void load().then(attach.bind(undefined, state, receive), reportLoadError);

  return detach.bind(undefined, state);
};
