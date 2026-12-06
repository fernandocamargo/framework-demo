import { reviews } from "@/clients/dummyjson/fixtures";
import { intlOf } from "framework/testing";

import { create } from "./helpers/reviews";

export function checkFormatting() {
  const english = create(intlOf("en-US").formatDate, reviews);

  const brazilian = create(intlOf("pt-BR").formatDate, reviews);

  const empty = create(intlOf().formatDate, []);

  expect(english).toMatchObject({
    average: 5,
    count: 1,
    reviews: [{ on: "Nov 1, 2026" }],
  });
  expect(brazilian.reviews[0]?.on).toBe("1 de nov. de 2026");
  expect(empty).toEqual({ average: 0, count: 0, reviews: [] });
  expect(
    create(intlOf().formatDate, [
      ...reviews,
      { comment: "Useful", date: "2026-11-02", rating: 2, reviewerName: "Sam" },
    ]).average,
  ).toBe(3.5);
}

test(
  "reviews format dates, average multiple ratings and handle no reviews",
  checkFormatting,
);
