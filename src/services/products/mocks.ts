import type { Mocks } from "framework";

import type {
  categories,
  create,
  get,
  inventory,
  remove,
  reviews,
  search,
  sellOut,
  setPrice,
  setStock,
  update,
} from "./index";
import type { Product } from "./types";

export const product = {
  brand: "Northlight",
  category: "lighting",
  description: "A reading lamp with an adjustable shade and a warm light.",
  id: 1,
  price: 39.95,
  rating: 4.5,
  stock: 24,
  thumbnail: "",
  title: "Adjustable reading lamp",
} satisfies Product;

export const items = [
  product,
  { ...product, id: 2 },
  { ...product, id: 3 },
  { ...product, id: 4 },
  { ...product, id: 5 },
  { ...product, id: 6 },
  { ...product, id: 7 },
  { ...product, id: 8 },
  { ...product, id: 9 },
  { ...product, id: 10 },
  { ...product, id: 11 },
  { ...product, id: 12 },
];

export default {
  categories: {
    empty: [],
    typical: [
      { name: "Furniture", slug: "furniture" },
      { name: "Groceries", slug: "groceries" },
      { name: "Home Decoration", slug: "home-decoration" },
      { name: "Lighting", slug: "lighting" },
    ],
  },
  create: { typical: undefined },
  get: {
    typical: { ...product, images: [] },
    unbranded: { ...product, brand: undefined, images: [] },
  },
  inventory: { empty: [], typical: items },
  remove: { typical: product },
  reviews: {
    empty: [],
    typical: [
      {
        comment: "A useful lamp for the desk.",
        date: "2026-01-15T12:00:00Z",
        rating: 4,
        reviewerName: "Alex Morgan",
      },
    ],
  },
  search: {
    empty: { items: [], page: 1, pages: 1, total: 0 },
    typical: {
      items,
      page: 1,
      pages: 17,
      total: 194,
    },
  },
  sellOut: { typical: { id: 1, stock: 0 } },
  setPrice: { typical: product },
  setStock: { typical: product },
  update: { typical: product },
} satisfies Mocks<{
  categories: typeof categories;
  create: typeof create;
  get: typeof get;
  inventory: typeof inventory;
  remove: typeof remove;
  reviews: typeof reviews;
  search: typeof search;
  sellOut: typeof sellOut;
  setPrice: typeof setPrice;
  setStock: typeof setStock;
  update: typeof update;
}>;
