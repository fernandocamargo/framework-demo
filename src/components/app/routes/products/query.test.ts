import { locate, read } from "./helpers/query";

export function checkDefaults() {
  expect(read({})).toEqual({
    category: "",
    order: "asc",
    page: 1,
    q: "",
    sort: "title",
  });
}

export function checkSort() {
  expect(
    read({
      category: "lighting",
      order: "asc",
      page: "2",
      q: "lamp",
      sort: "price:desc",
    }),
  ).toEqual({
    category: "lighting",
    order: "desc",
    page: 2,
    q: "lamp",
    sort: "price",
  });
  expect(read({ order: "desc", sort: "rating" })).toMatchObject({
    order: "desc",
    sort: "rating",
  });
}

export function checkInvalid(page: string) {
  expect(read({ order: "bad", page, sort: "bad" })).toMatchObject({
    order: "asc",
    page: 1,
    sort: "title",
  });
}

export function checkPaging() {
  const destination = locate(
    "category=lights+%26+shades&q=desk&sort=price&order=desc&page=2&extra=keep",
    3,
  );

  expect(destination.pathname).toBe("/products");
  expect(Object.fromEntries(new URLSearchParams(destination.search))).toEqual({
    category: "lights & shades",
    extra: "keep",
    order: "desc",
    page: "3",
    q: "desk",
    sort: "price",
  });
  expect(locate("", 1).search).toBe("?page=1");
}

test("missing address values use catalogue defaults", checkDefaults);

test(
  "sort choices and separate address directions reach the service",
  checkSort,
);

test.each(["", "0", "-1", "1.5", "Infinity", "9007199254740992", "bad"])(
  "invalid page %s uses the first page",
  checkInvalid,
);

test("paging preserves every other search parameter", checkPaging);
