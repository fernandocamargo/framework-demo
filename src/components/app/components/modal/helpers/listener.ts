import { fromCallback } from "xstate";
import type { CallbackLogicFunction } from "xstate";

import type { Intent, Message } from "@/components/app/components/modal/types";

export const forward = (
  send: (message: Message) => void,
  type: Intent["type"],
  event: Event,
) => {
  event.preventDefault();
  send({ type });
};

export const listen = ({
  input: { target, type },
  sendBack,
}: Parameters<CallbackLogicFunction<Message, Message, Intent>>[0]) => {
  if (!target) return;

  const receive = forward.bind(undefined, sendBack, type);
  target.addEventListener("close", receive);

  return target.removeEventListener.bind(target, "close", receive);
};

export const follow = fromCallback(listen);
