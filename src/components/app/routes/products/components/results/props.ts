import { describe } from "./helpers/categories";

export default ({
  filter,
  filters,
  query,
  routes: { data: categories },
  summary,
  title,
  total,
}) => ({
  categories,
  category: describe(categories, filters),
  filter,
  filters,
  query,
  summary,
  title,
  total,
});
