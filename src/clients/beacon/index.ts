import { describeError } from "framework";
import type { FailureDetail } from "framework";

export const sendFailure = (
  failuresUrl: string | undefined,
  {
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
  }: FailureDetail,
) => {
  if (!failuresUrl) return;

  navigator.sendBeacon(
    failuresUrl,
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

export default ({ env: { failuresUrl } }) => ({
  send: sendFailure.bind(undefined, failuresUrl),
});
