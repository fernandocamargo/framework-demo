import { read } from "@/services/auth/helpers/permissions";
import { make } from "framework/testing";

import mayChange from "./acl";
import mayCreate from "./components/create-link/acl";
import mayOpen from "./routes/new/acl";

export function verifyGrants() {
  for (const role of ["guest", "admin", "moderator", "user"] as const) {
    const acl = read(role);
    expect(make(mayChange, { acl })).toBe(role !== "user");
    expect(make(mayCreate, { acl })).toBe(role !== "user");
    expect(make(mayOpen, { acl })).toBe(role !== "user");
  }

  const updater = read("user");
  updater.grants.products.push("update");
  expect(make(mayChange, { acl: updater })).toBe(true);
  expect(make(mayCreate, { acl: updater })).toBe(false);
  expect(make(mayOpen, { acl: updater })).toBe(false);
  const creator = read("user");
  creator.grants.products.push("create");
  expect(make(mayCreate, { acl: creator })).toBe(false);
}

test(
  "guests and update grants permit editing and new products also require create",
  verifyGrants,
);
