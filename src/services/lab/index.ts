import { record } from "@/store/slices/lab/helpers/session";
import { queries } from "framework";
import type { ActivityEvent } from "framework";

import { isReadProbeArmed } from "./helpers/probe";

export const forget = () => () =>
  queries.resetQueries({ queryKey: ["framework", "read"] });

export const observe = () => (event: ActivityEvent) => {
  if (event.kind === "read" && event.status === "pending") return;

  if (event.kind === "refresh" && event.status !== "retrying") return;

  const kind =
    event.status === "failed" && event.kind !== "fault" ? "failed" : event.kind;

  if (kind !== "navigation") record(kind, event.text);
};

export const probeRead = () => () =>
  isReadProbeArmed()
    ? Promise.reject(new Error("Sentry read-surface probe from Network lab"))
    : Promise.resolve("ready");
