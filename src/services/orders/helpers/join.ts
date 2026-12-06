import type {
  Cart,
  Customer,
  Detailed,
  Line,
  Order,
  Product,
  Summary,
  User,
} from "@/services/orders/types";

export const identify = (identifier: number, user: User) =>
  user.id === identifier;

export const describe = (user: User): Customer => ({
  address: {
    city: user.address.city,
    country: user.address.country,
    postalCode: user.address.postalCode,
    region: user.address.stateCode,
    street: user.address.address,
  },
  firstName: user.firstName,
  id: user.id,
  lastName: user.lastName,
});

export const summarize = (cart: Summary, user: User): Order => ({
  customer: describe(user),
  id: cart.id,
  items: cart.totalProducts,
  quantity: cart.totalQuantity,
  total: cart.discountedTotal,
});

export const join = (users: User[], cart: Summary): Order[] => {
  const user = users.find(identify.bind(undefined, cart.userId));

  return user ? [summarize(cart, user)] : [];
};

export const compare = (first: Order, second: Order) => first.id - second.id;

export const convert = (product: Product): Line => ({
  id: product.id,
  price: product.price,
  quantity: product.quantity,
  thumbnail: product.thumbnail,
  title: product.title,
  total: product.discountedTotal,
});

export const detail = (cart: Cart, user: User): Detailed => ({
  ...summarize(cart, user),
  lines: cart.products.map(convert),
});
