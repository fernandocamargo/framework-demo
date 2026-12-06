import { categories } from "@/clients/dummyjson/fixtures";
import type { Mocks } from "framework";

import type { Props } from "./types";

export default {
  filteredProducts: {
    categories,
    filters: {
      category: "lighting",
      order: "desc",
      page: 1,
      q: "lamp",
      sort: "price",
    },
  },
  noCategories: {
    categories: [],
    filters: { category: "", order: "asc", page: 1, q: "", sort: "title" },
  },
  typical: {
    categories,
    filters: { category: "", order: "asc", page: 1, q: "", sort: "title" },
  },
} satisfies Mocks<Props>;
