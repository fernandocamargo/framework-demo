import {
  expire as expireAccess,
  read as readLab,
  restore,
} from "@/store/slices/lab/helpers/session";

import { read as readPermissions } from "./helpers/permissions";
import { isProfile, read, recover, refuse, reject } from "./helpers/profile";
import { enter, isSignedOut, leave } from "./helpers/session";
import type { Credentials, Profile } from "./types";

export const profile =
  ({
    clients: {
      dummyjson: { get },
    },
  }) =>
  async (signal?: AbortSignal) => {
    if (isSignedOut()) return null;

    return get("/auth/me", isProfile, { signal }).then(read).catch(recover);
  };

export const permissions = () => (person: null | Profile) =>
  readPermissions(person?.role ?? "guest");

export const signIn =
  ({
    clients: {
      dummyjson: { get, post },
    },
  }) =>
  async (
    credentials: Credentials,
    messages: { cookiesBlocked: string; refused: string },
  ) => {
    await post("/auth/login", {
      ...credentials,
      expiresInMins: readLab().settings.tokenMinutes,
    }).catch(reject.bind(undefined, messages.refused));

    restore();

    const person = await get("/auth/me", isProfile).catch(
      refuse.bind(undefined, messages.cookiesBlocked),
    );

    if (person.username !== credentials.username)
      throw new Error(messages.cookiesBlocked);

    enter();
  };

export const signOut = () => () => leave();

// Cookie-backed refresh handles the next simulated 401 without exposing either token.
export const expire =
  ({
    services: {
      auth: { profile },
    },
  }) =>
  async () => {
    if ((await profile()) && !isSignedOut()) expireAccess();
  };

// shortcut: logout clears both cookies, use selective revocation when the API supports it.
export const revoke =
  ({
    clients: {
      dummyjson: { post },
    },
  }) =>
  async () => {
    await post("/auth/logout", {}).catch(recover);
    await leave();
  };
