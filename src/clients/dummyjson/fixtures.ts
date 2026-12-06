export const inventory = {
  products: [
    { category: "lighting", id: 1, price: 30, stock: 0, title: "Lamp A" },
    { category: "lighting", id: 2, price: 50, stock: 4, title: "Lamp B" },
    { category: "lighting", id: 3, price: 40, stock: 100, title: "Lamp C" },
    { category: "desks", id: 4, price: 200, stock: 2, title: "Desk" },
    { category: "audio", id: 5, price: 5, stock: 5, title: "Cable" },
  ],
  total: 5,
};

export const categories = [
  { name: "Lighting", slug: "lighting" },
  { name: "Desks", slug: "desks" },
  { name: "Audio", slug: "audio" },
];

export const products = [
  {
    brand: "North",
    category: "lighting",
    description: "A reading lamp with a brass shade.",
    id: 1,
    price: 30,
    rating: 4.5,
    stock: 0,
    thumbnail: "https://placehold.co/240x180?text=Lamp+A",
    title: "Lamp A",
  },
  {
    category: "lighting",
    description: "A dimmable floor lamp.",
    id: 2,
    price: 50,
    rating: 4,
    stock: 4,
    thumbnail: "https://placehold.co/240x180?text=Lamp+B",
    title: "Lamp B",
  },
  {
    category: "lighting",
    description: "A compact desk light.",
    id: 3,
    price: 40,
    rating: 3.5,
    stock: 100,
    thumbnail: "https://placehold.co/240x180?text=Lamp+C",
    title: "Lamp C",
  },
  {
    brand: "North",
    category: "desks",
    description: "An oak writing desk.",
    id: 4,
    price: 200,
    rating: 4.8,
    stock: 2,
    thumbnail: "https://placehold.co/240x180?text=Desk",
    title: "Desk",
  },
  {
    category: "audio",
    description: "A braided audio cable.",
    id: 5,
    price: 5,
    rating: 4.2,
    stock: 5,
    thumbnail: "https://placehold.co/240x180?text=Cable",
    title: "Cable",
  },
];

export const reviews = [
  {
    comment: "A useful reading light.",
    date: "2026-11-01T10:00:00.000Z",
    rating: 5,
    reviewerName: "Alex Reed",
  },
];

export const users = [
  {
    address: {
      address: "12 Oak Street",
      city: "Austin",
      country: "United States",
      postalCode: "78701",
      stateCode: "TX",
    },
    firstName: "Alex",
    id: 1,
    lastName: "Reed",
  },
  {
    address: {
      address: "24 Pine Street",
      city: "Seattle",
      country: "United States",
      postalCode: "98101",
      stateCode: "WA",
    },
    firstName: "Sam",
    id: 2,
    lastName: "Lee",
  },
];

export const carts = [
  {
    discountedTotal: 54,
    id: 1,
    products: [
      {
        discountedTotal: 54,
        id: 1,
        price: 30,
        quantity: 2,
        thumbnail: "https://placehold.co/240x180?text=Lamp+A",
        title: "Lamp A",
      },
    ],
    totalProducts: 1,
    totalQuantity: 2,
    userId: 1,
  },
  {
    discountedTotal: 190,
    id: 2,
    products: [
      {
        discountedTotal: 190,
        id: 4,
        price: 200,
        quantity: 1,
        thumbnail: "https://placehold.co/240x180?text=Desk",
        title: "Desk",
      },
    ],
    totalProducts: 1,
    totalQuantity: 1,
    userId: 2,
  },
];

export const create = (_value: undefined, index: number) => ({
  brand: "North",
  category: "desks",
  description: "An adjustable work desk.",
  id: index + 6,
  price: 100 + index,
  rating: 4,
  stock: 20 + index,
  thumbnail: "https://placehold.co/240x180?text=Desk",
  title: `Work Desk ${String(index + 1).padStart(2, "0")}`,
});

export const catalogue = products.concat(Array.from({ length: 20 }, create));

export const createCart = (id: number) => ({
  discountedTotal: id % 12 === 0 ? 54 : 190,
  id,
  totalProducts: 1,
  totalQuantity: id % 12 === 0 ? 2 : 1,
  userId: id % 12 === 0 ? 1 : 2,
});

// Paging fixtures retain the smaller cart fixtures used by service tests.
export const pagedCarts = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22,
  23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40,
].map(createCart);

/** The pictures of the fixture products: their thumbnails sit on this host. */
export const PICTURES = "https://placehold.co/*";

/** One plain picture for every thumbnail, so no story or flow reaches the network. */
export const picture =
  '<svg xmlns="http://www.w3.org/2000/svg" width="56" height="56"><rect width="56" height="56" fill="#87918a"/></svg>';

export const complete = (summary: ReturnType<typeof createCart>) => {
  const cart = carts.find(hasCustomer.bind(undefined, summary.userId));

  if (!cart)
    throw new Error(`Missing cart fixture for customer ${summary.userId}.`);

  return { ...summary, products: cart.products };
};

export const hasCustomer = (identifier: number, cart: { userId: number }) =>
  cart.userId === identifier;

export const detailedCarts = pagedCarts.map(complete);
