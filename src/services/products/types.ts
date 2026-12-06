/** A product projected for the stock report from DummyJSON's inventory. */
export type Listed = {
  category: string;
  id: number;
  price: number;
  stock: number;
  title: string;
};

export type Category = { name: string; slug: string };

export type Listing = { products: Listed[]; total: number };

export type Product = Listed & {
  brand?: string;
  description: string;
  rating: number;
  thumbnail: string;
};

export type Detailed = Product & { images: string[] };

export type Review = {
  comment: string;
  date: string;
  rating: number;
  reviewerName: string;
};

export type Query = {
  category: string;
  order: "asc" | "desc";
  page: number;
  q: string;
  sort: "price" | "rating" | "stock" | "title";
};

export type Results = { products: Product[]; total: number };

export type Page = {
  items: Product[];
  page: number;
  pages: number;
  total: number;
};

export type Stock = { id: number; stock: number };

/** The fields a person can change in the product editor. */
export type Changes = Pick<
  Product,
  "category" | "description" | "price" | "stock" | "title"
> & { brand: string };

export type Update = Changes & { id: number };

export type Price = { id: number; price: number };
