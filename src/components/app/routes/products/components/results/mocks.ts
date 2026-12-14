import { format } from "@/components/app/routes/products/helpers/examples";
import type { Mocks } from "framework";

import type { Props } from "./types";

export default {
  filteredProducts: {
    filter: "both",
    filters: {
      category: "lighting",
      order: "desc",
      page: 1,
      q: "lamp",
      sort: "price",
    },
    query: "?q=lamp&category=lighting&sort=price:desc",
    summary: format,
    title: "Products",
    total: 3,
  },
  noResults: {
    filter: "q",
    filters: {
      category: "",
      order: "asc",
      page: 1,
      q: "unknown",
      sort: "title",
    },
    query: "?q=unknown",
    summary: format,
    title: "Products",
    total: 0,
  },
  typical: {
    filter: "none",
    filters: { category: "", order: "asc", page: 1, q: "", sort: "title" },
    query: "",
    summary: format,
    title: "Products",
    total: 5,
  },
} satisfies Mocks<Props>;
