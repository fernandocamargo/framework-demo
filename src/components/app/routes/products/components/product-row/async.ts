export const setStock =
  ({
    services: {
      products: { setStock },
    },
  }) =>
  (id: number, stock: number) =>
    setStock({ id, stock });
