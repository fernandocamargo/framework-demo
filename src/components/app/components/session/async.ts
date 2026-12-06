import type { Credentials } from "@/services/auth/types";

export default ({
  services: {
    auth: { profile },
  },
}) => profile();

export const signIn =
  ({
    services: {
      auth: { signIn },
    },
  }) =>
  (
    credentials: Credentials,
    messages: { cookiesBlocked: string; refused: string },
  ) =>
    signIn(credentials, messages);

export const signOut =
  ({
    services: {
      auth: { signOut },
    },
  }) =>
  () =>
    signOut();
