export default async ({
  services: {
    products: { categories, inventory },
  },
  signal,
}) => {
  const [products, names] = await Promise.all([
    inventory(signal),
    categories(signal),
  ]);

  return { asOf: new Date().toISOString(), categories: names, products };
};
