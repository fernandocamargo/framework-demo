export type Address = {
  city: string;
  country: string;
  postalCode: string;
  region: string;
  street: string;
};

export type Customer = {
  address: Address;
  firstName: string;
  id: number;
  lastName: string;
};

export type Line = {
  id: number;
  price: number;
  quantity: number;
  thumbnail: string;
  title: string;
  total: number;
};

export type Order = {
  customer: Customer;
  id: number;
  items: number;
  quantity: number;
  total: number;
};

export type Detailed = Order & { lines: Line[] };

export type Summary = {
  discountedTotal: number;
  id: number;
  totalProducts: number;
  totalQuantity: number;
  userId: number;
};

export type Product = {
  discountedTotal: number;
  id: number;
  price: number;
  quantity: number;
  thumbnail: string;
  title: string;
};

export type Cart = Summary & { products: Product[] };

export type User = {
  address: {
    address: string;
    city: string;
    country: string;
    postalCode: string;
    stateCode: string;
  };
  firstName: string;
  id: number;
  lastName: string;
};

export type Region = { code: string; lat: number; lng: number; name: string };

export type Tally = {
  code: string;
  lat: null | number;
  lng: null | number;
  name: string;
  orders: number;
  value: number;
};
