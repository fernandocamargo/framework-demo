import type { Permissions } from "@/services/auth/types";

// This table stands in for a backend permissions endpoint, which DummyJSON does not provide.
export const BY_ROLE: Record<Permissions["role"], Omit<Permissions, "role">> = {
  admin: {
    grants: {
      customers: ["read"],
      orders: ["read"],
      prices: ["update"],
      products: ["read", "create", "update", "delete"],
    },
    limits: { priceChange: null },
  },
  guest: {
    grants: { customers: [], orders: [], prices: [], products: ["read"] },
    limits: { priceChange: 0 },
  },
  moderator: {
    grants: {
      customers: [],
      orders: ["read"],
      prices: ["update"],
      products: ["read", "create", "update"],
    },
    limits: { priceChange: 20 },
  },
  user: {
    grants: { customers: [], orders: [], prices: [], products: ["read"] },
    limits: { priceChange: 0 },
  },
};

export const read = (role: Permissions["role"]): Permissions => ({
  role,
  ...structuredClone(BY_ROLE[role]),
});
