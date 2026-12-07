import type {
  Page,
  Price,
  Product,
  Stock,
  Update,
} from "@/services/products/types";

export const revise = <Value extends Product>(
  product: Value,
  { id, ...changes }: Price | Stock | Update,
): Value => (product.id === id ? { ...product, ...changes } : product);

export const change = (stock: Price | Stock | Update, product: Product) =>
  revise(product, stock);

export const replace = (page: Page, stock: Price | Stock | Update): Page => ({
  ...page,
  items: page.items.map(change.bind(undefined, stock)),
});

export const sell = (id: number): Stock => ({ id, stock: 0 });

export const empty = (page: Page, id: number) => replace(page, sell(id));

export const deplete = <Value extends Product>(product: Value, id: number) =>
  revise(product, sell(id));

export const reject = (message: string | undefined, cause: unknown): never => {
  if (message) throw Error(message, { cause });

  throw cause;
};
