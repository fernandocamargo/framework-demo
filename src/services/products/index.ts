import { LISTED, PAGE_SIZE, SELECT_PRODUCTS } from "./constants";
import { filter, paginate } from "./helpers/search";
import { reject, sell } from "./helpers/stock";
import {
  isCategories,
  isComplete,
  isDetailed,
  isListing,
  isProduct,
  isResults,
  isReviews,
} from "./helpers/validation";
import type { Changes, Price, Query, Stock, Update } from "./types";

export const search =
  ({
    clients: {
      dummyjson: { get },
    },
  }) =>
  async (query: Query, signal?: AbortSignal) => {
    const sorting = {
      order: query.order,
      select: SELECT_PRODUCTS,
      sortBy: query.sort,
    };

    if (query.category) {
      const { products } = await get(
        `/products/category/${encodeURIComponent(query.category)}`,
        isComplete,
        { query: { ...sorting, limit: 0 }, signal },
      );

      return filter(query, products);
    }

    const { products, total } = await get(
      query.q ? "/products/search" : "/products",
      isResults,
      {
        query: {
          ...sorting,
          limit: PAGE_SIZE,
          q: query.q,
          skip: (query.page - 1) * PAGE_SIZE,
        },
        signal,
      },
    );

    return paginate(query.page, products, total);
  };

export const get =
  ({
    clients: {
      dummyjson: { get },
    },
  }) =>
  async (id: number, signal?: AbortSignal) =>
    get(`/products/${id}`, isDetailed, {
      query: { select: `${SELECT_PRODUCTS},images` },
      signal,
    });

export const reviews =
  ({
    clients: {
      dummyjson: { get },
    },
  }) =>
  async (id: number, signal?: AbortSignal) => {
    const { reviews } = await get(`/products/${id}`, isReviews, {
      query: { select: "reviews" },
      signal,
    });

    return reviews;
  };

/** Every product kept by DummyJSON, without local changes. */
export const inventory =
  ({
    clients: {
      dummyjson: { get },
    },
  }) =>
  async (signal?: AbortSignal) => {
    const { products } = await get("/products", isListing, {
      query: { limit: 0, select: LISTED },
      signal,
    });

    return products;
  };

export const categories =
  ({
    clients: {
      dummyjson: { get },
    },
  }) =>
  async (signal?: AbortSignal) =>
    get("/products/categories", isCategories, { signal });

export const setStock =
  ({
    clients: {
      dummyjson: { patch },
    },
  }) =>
  ({ id, stock }: Stock, message?: string) =>
    patch(`/products/${id}`, { stock }, isProduct).catch(
      reject.bind(undefined, message),
    );

export const update =
  ({
    clients: {
      dummyjson: { patch },
    },
  }) =>
  ({ id, ...changes }: Update) =>
    patch(`/products/${id}`, changes, isProduct);

export const create =
  ({
    clients: {
      dummyjson: { post },
    },
  }) =>
  (changes: Changes) =>
    post("/products/add", changes);

export const remove =
  ({
    clients: {
      dummyjson: { delete: remove },
    },
  }) =>
  (id: number) =>
    remove(`/products/${id}`, isProduct);

export const setPrice =
  ({
    clients: {
      dummyjson: { patch },
    },
  }) =>
  ({ id, price }: Price) =>
    patch(`/products/${id}`, { price }, isProduct);

export const sellOut = () => (id: number) => Promise.resolve(sell(id));
