import { defaults } from "@/components/app/routes/products/routes/:id/routes/edit/helpers/defaults";
import type { Read } from "@/components/app/routes/products/routes/:id/routes/edit/types";

export const prepare = (product: Read) => ({
  defaults: defaults({ data: product }),
  id: product.id,
  product,
});
