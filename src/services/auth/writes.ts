import { profile, revoke, signIn, signOut } from "./index";

export default () => [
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
