import { createElement } from "react";
import type { ReactNode } from "react";

import type { Part } from "@/components/app/routes/products/routes/:id/components/reviews/types";

import type { format } from "./reviews";

export const renderCount = (count: number, chunks: ReactNode[]) =>
  createElement("data", { itemProp: "reviewCount", value: count }, chunks);

export const renderMean = (average: number, chunks: ReactNode[]) =>
  createElement("data", { itemProp: "ratingValue", value: average }, chunks);

export const renderAuthor = (chunks: ReactNode[]) =>
  createElement(
    "span",
    {
      itemProp: "author",
      itemScope: true,
      itemType: "https://schema.org/Person",
    },
    createElement("span", { itemProp: "name" }, chunks),
  );

export const renderDate = (date: string, chunks: ReactNode[]) =>
  createElement("time", { dateTime: date, itemProp: "datePublished" }, chunks);

export const render = (
  by: (values: {
    author: Part;
    date: Part;
    name: string;
    on: string;
  }) => ReactNode,
  rate: (values: { rating: number }) => string,
  { comment, date, on, rating, reviewerName }: ReturnType<typeof format>,
) =>
  createElement(
    "li",
    {
      itemProp: "review",
      itemScope: true,
      itemType: "https://schema.org/Review",
      key: `${reviewerName}:${date}`,
    },
    createElement(
      "span",
      {
        itemProp: "reviewRating",
        itemScope: true,
        itemType: "https://schema.org/Rating",
      },
      createElement("span", { "aria-hidden": true }, `${rating}/5`),
      createElement(
        "meter",
        {
          "aria-label": rate({ rating }),
          itemProp: "ratingValue",
          max: 5,
          min: 0,
          value: rating,
        },
        rate({ rating }),
      ),
      createElement("meta", { content: "5", itemProp: "bestRating" }),
    ),
    createElement("p", { itemProp: "reviewBody" }, comment),
    createElement(
      "p",
      undefined,
      by({
        author: renderAuthor,
        date: renderDate.bind(undefined, date),
        name: reviewerName,
        on,
      }),
    ),
  );
