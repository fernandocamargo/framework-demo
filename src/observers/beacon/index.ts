import { env } from "@/environment";
import { describeError } from "framework";
import type { Failure, Observers } from "framework";

export const send = ({
  detail: {
    componentStack,
    error,
    folder,
    handled,
    inline,
    location,
    source,
    status,
    statusText,
    surface,
  },
}: Failure) => {
  if (!env.failuresUrl) return;

  navigator.sendBeacon(
    env.failuresUrl,
    JSON.stringify({
      componentStack,
      error: describeError(error),
      folder,
      handled,
      inline,
      location,
      source,
      status,
      statusText,
      surface,
    }),
  );
};

export default ({ failures }: Observers) => {
  failures.addEventListener("failure", send);
};
