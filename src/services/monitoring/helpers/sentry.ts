import { record } from "@/store/slices/lab/helpers/session";

export const recordSentry = (summary: string, eventId: string | undefined) => {
  if (eventId) record("sentry", `${eventId} · ${summary}`);
};
