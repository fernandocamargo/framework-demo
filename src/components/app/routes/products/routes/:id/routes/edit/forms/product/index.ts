import type { Read } from "@/components/app/routes/products/routes/:id/routes/edit/types";

export default ({ routes: { data: product } }: { routes: { data: Read } }) => ({
  brand: product.brand ?? "",
  category: product.category ?? "",
  description: product.description ?? "",
  price: String(product.price ?? ""),
  stock: String(product.stock ?? 0),
  title: product.title ?? "",
});
