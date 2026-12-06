import { SELECT_CARTS, SELECT_USER } from "./constants";
import { compare, detail, join } from "./helpers/join";
import { isCart, isCarts, isUser, isUsers } from "./helpers/validation";
import type { Order } from "./types";

/** Carts without a customer do not appear in the ledger. */
export const list =
  ({
    clients: {
      dummyjson: { get },
    },
  }) =>
  async (signal?: AbortSignal): Promise<Order[]> => {
    const [{ carts }, { users }] = await Promise.all([
      get("/carts", isCarts, {
        query: { limit: 0, select: SELECT_CARTS },
        signal,
      }),
      get("/users", isUsers, {
        query: { limit: 0, select: SELECT_USER },
        signal,
      }),
    ]);

    return carts.flatMap(join.bind(undefined, users)).sort(compare);
  };

export const get =
  ({
    clients: {
      dummyjson: { get },
    },
  }) =>
  async (id: number, signal?: AbortSignal) => {
    const cart = await get(`/carts/${id}`, isCart, { signal });

    signal?.throwIfAborted();

    const user = await get(`/users/${cart.userId}`, isUser, {
      query: { select: SELECT_USER },
      signal,
    });

    return detail(cart, user);
  };
