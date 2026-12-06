import { identify } from "./products";

test("sell out selects only a product edit address", () => {
  expect(identify("/products/1/edit")).toBe(1);
  expect(identify("/products/1/edit/")).toBe(1);

  for (const pathname of [
    "/products",
    "/products/new",
    "/products/1",
    "/products/1/delete",
    "/products/no/edit",
    "/products/0/edit",
  ])
    expect(identify(pathname)).toBeUndefined();
});
