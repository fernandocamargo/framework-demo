import { create } from "@/components/app/routes/products/routes/:id/routes/edit/helpers/categories";

export default ({ choose, field, label, problem, routes: { data } }) => ({
  choose,
  field,
  label,
  options: create(data),
  problem,
});
