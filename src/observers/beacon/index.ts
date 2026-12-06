import { env } from "@/environment";
import type { Failure, Observers } from "framework";

export const send = ({
  detail: { componentStack, error, folder, handled, surface },
}: Failure) => {
  if (!env.failuresUrl) return;

  navigator.sendBeacon(
    env.failuresUrl,
    JSON.stringify({
      componentStack,
      error: { message: error.message, name: error.name, stack: error.stack },
      folder,
      handled,
      surface,
    }),
  );
};

export default ({ failures }: Observers) => {
  failures.addEventListener("failure", send);
};
