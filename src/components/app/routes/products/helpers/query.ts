import type { Query } from "@/services/products/types";

export const read = ({
  category = "",
  order,
  page,
  q = "",
  sort,
}: Record<string, string | undefined>): Query => {
  const [field, direction] = (sort ?? "title").split(":");
  const number = Number(page ?? 1);

  return {
    category,
    order: (direction ?? order) === "desc" ? "desc" : "asc",
    page: Number.isSafeInteger(number) && number > 0 ? number : 1,
    q,
    sort:
      field === "price" || field === "rating" || field === "stock"
        ? field
        : "title",
  };
};

export const locate = (search: string, page: number) => {
  const parameters = new URLSearchParams(search);
  parameters.set("page", String(page));

  return { pathname: "/products", search: `?${parameters}` };
};

export const match = (slug: string, category: { slug: string }) =>
  category.slug === slug;
