import { carts, users } from "@/clients/dummyjson/fixtures";

import { detail, join } from "./helpers/join";
import mocks from "./mocks";

test("order variations match the service results for fixtures", () => {
  const cart = carts[0];
  const user = users[0];
  expect(cart).toBeDefined();
  expect(user).toBeDefined();

  if (!cart || !user) throw new Error("Missing order fixtures");

  expect(mocks.get.typical).toEqual(detail(cart, user));
  expect(mocks.list.typical).toEqual(join(users, cart));
  expect(mocks.list.empty).toEqual([]);
});
