import type { Changes } from "@/services/products/types";

export const prepare = (values: Changes): Changes => ({
  ...values,
  brand: values.brand.trim(),
  description: values.description.trim(),
  price: Math.round(values.price * 100) / 100,
  stock: Math.trunc(values.stock),
  title: values.title.trim(),
});

export const describe = (cause: unknown) =>
  cause instanceof Error ? cause.message : String(cause);
