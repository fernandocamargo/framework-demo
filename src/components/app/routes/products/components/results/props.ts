import { describe } from "./helpers/categories";

export default ({
  data: categories,
  filter,
  filters,
  query,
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
