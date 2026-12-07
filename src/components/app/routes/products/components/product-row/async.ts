export const setStock =
  ({
    services: {
      products: { setStock },
    },
  }) =>
  (id: number, stock: number, message: string) =>
    setStock({ id, stock }, message);
