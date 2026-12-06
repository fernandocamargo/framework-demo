import type { Props } from "./components/results/types";
import { locate, read } from "./helpers/query";

export default ({
  routes: {
    data: { items, page, pages, total },
    location: { search: query },
  },
  search: { category, order, page: selectedPage, q, sort },
}) => {
  const filters = read({ category, order, page: selectedPage, q, sort });

  const filter: Props["filter"] =
    filters.q && filters.category
      ? "both"
      : filters.q
        ? "q"
        : filters.category
          ? "category"
          : "none";

  return {
    filter,
    filters,
    items,
    narrowed: Boolean(filters.q || filters.category),
    paging: {
      next: page < pages ? locate(query, page + 1) : undefined,
      page,
      pages,
      previous: page > 1 ? locate(query, page - 1) : undefined,
    },
    query,
    total,
  };
};
