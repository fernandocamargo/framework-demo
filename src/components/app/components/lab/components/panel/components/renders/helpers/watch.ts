import { fromCallback } from "xstate";
import type { CallbackLogicFunction } from "xstate";

import type {
  Event,
  RecordEvent,
} from "@/components/app/components/lab/components/panel/components/renders/types";
import { observeRenderCycles } from "framework";
import type { RenderCommitBatch } from "framework";

export const forward = (
  send: (event: RecordEvent) => void,
  batch: RenderCommitBatch,
) => {
  send({ batch, type: "record" });
};

export const listen = ({
  sendBack,
}: Parameters<CallbackLogicFunction<Event, RecordEvent>>[0]) =>
  observeRenderCycles(forward.bind(undefined, sendBack), {
    ignorePrefixes: ["components/app/components/lab"],
  });

export const observe = fromCallback(listen);
