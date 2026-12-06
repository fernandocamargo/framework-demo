import { match } from "@/components/app/routes/products/helpers/query";
import type { Category, Query } from "@/services/products/types";

export const describe = (categories: Category[], { category }: Query) =>
  categories.find(match.bind(undefined, category))?.name ?? category;
