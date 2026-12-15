import { profile, revoke, signIn, signOut } from "./index";

export const writes = () => [
  {
    operation: signIn,
    reads: [{ operation: profile }],
  },
  {
    operation: signOut,
    reads: [{ operation: profile, reset: true }],
  },
  {
    operation: revoke,
    reads: [{ operation: profile, reset: true }],
  },
];
