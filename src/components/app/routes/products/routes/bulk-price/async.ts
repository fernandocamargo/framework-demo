export default async ({
  services: {
    auth: { permissions, profile },
    products: { categories: readCategories },
  },
  signal,
}) => {
  const [categories, person] = await Promise.all([
    readCategories(signal),
    profile(),
  ]);

  const {
    limits: { priceChange },
  } = permissions(person);

  return { categories, priceChange };
};

export const read = ({
  services: {
    products: { search },
  },
}) => search;

export const save = ({
  services: {
    products: { setPrice },
  },
}) => setPrice;
