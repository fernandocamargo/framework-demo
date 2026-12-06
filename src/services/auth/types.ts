export type Credentials = { password: string; username: string };

export type Profile = {
  firstName: string;
  id: number;
  image: string;
  lastName: string;
  role: "admin" | "moderator" | "user";
  username: string;
};

export type Permissions = {
  grants: {
    customers: "read"[];
    orders: "read"[];
    prices: "update"[];
    products: ("create" | "delete" | "read" | "update")[];
  };
  limits: { priceChange: null | number };
  role: "guest" | Profile["role"];
};
