import type { Mocks } from "framework";

import type {
  expire,
  permissions,
  profile,
  revoke,
  signIn,
  signOut,
} from "./index";

export default {
  expire: { typical: undefined },
  permissions: {
    typical: {
      grants: {
        customers: [],
        orders: [],
        prices: [],
        products: ["read"],
      },
      limits: { priceChange: 0 },
      role: "guest",
    },
  },
  profile: {
    guest: null,
    typical: {
      firstName: "Emily",
      id: 1,
      image: "",
      lastName: "Johnson",
      role: "admin",
      username: "emilys",
    },
  },
  revoke: { typical: undefined },
  signIn: { typical: undefined },
  signOut: { typical: undefined },
} satisfies Mocks<{
  expire: typeof expire;
  permissions: typeof permissions;
  profile: typeof profile;
  revoke: typeof revoke;
  signIn: typeof signIn;
  signOut: typeof signOut;
}>;
