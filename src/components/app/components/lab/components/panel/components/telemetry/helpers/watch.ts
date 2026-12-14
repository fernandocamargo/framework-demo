import { fromCallback } from "xstate";
import type { CallbackLogicFunction } from "xstate";

import type {
  Event,
  RecordEvent,
} from "@/components/app/components/lab/components/panel/components/telemetry/types";
import { getTelemetryHistory, subscribeTelemetryHistory } from "framework";

export const forward = (send: (event: RecordEvent) => void) => {
  send({ events: getTelemetryHistory(), type: "record" });
};

export const listen = ({
  sendBack,
}: Parameters<CallbackLogicFunction<Event, RecordEvent>>[0]) => {
  const update = forward.bind(undefined, sendBack);
  const unsubscribe = subscribeTelemetryHistory(update);
  update();

  return unsubscribe;
};

export const observe = fromCallback(listen);
