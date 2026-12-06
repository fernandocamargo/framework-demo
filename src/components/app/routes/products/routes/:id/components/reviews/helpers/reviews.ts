import type { Review } from "@/services/products/types";
import type { Intl } from "framework";

export const sum = (total: number, { rating }: Review) => total + rating;

export const format = (formatDate: Intl["formatDate"], review: Review) => ({
  ...review,
  on: formatDate(review.date, { dateStyle: "medium", timeZone: "UTC" }),
});

export const average = (reviews: Review[]) =>
  reviews.length ? reviews.reduce(sum, 0) / reviews.length : 0;

export const create = (formatDate: Intl["formatDate"], reviews: Review[]) => ({
  average: average(reviews),
  count: reviews.length,
  reviews: reviews.map(format.bind(undefined, formatDate)),
});
