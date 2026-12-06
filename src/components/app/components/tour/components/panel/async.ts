import { DEMOS } from "@/components/app/components/session/helpers/accounts";

import { serve as enable } from "./helpers/flags";
import type { SignIn } from "./types";

export const signIn =
  ({
    services: {
      auth: { signIn },
    },
  }) =>
  (messages: SignIn) =>
    signIn(DEMOS[0], messages);

export const serve = () => enable;
