import type { Changes } from "@/services/products/types";

import type { Read } from "./types";

export default ({
  params: { id },
  services: {
    products: { get },
  },
  signal,
}): Promise<Read> => (id ? get(Number(id), signal) : Promise.resolve({}));

export const save =
  ({
    services: {
      products: { create, update },
    },
  }) =>
  (input: { changes: Changes; id?: number }) =>
    input.id === undefined
      ? create(input.changes)
      : update({ ...input.changes, id: input.id });
