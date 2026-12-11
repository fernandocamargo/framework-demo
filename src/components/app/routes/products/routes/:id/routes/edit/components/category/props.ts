import { create } from "@/components/app/routes/products/routes/:id/routes/edit/helpers/categories";

export default ({ choose, data, field, label, problem }) => ({
  choose,
  field,
  label,
  options: create(data),
  problem,
});
