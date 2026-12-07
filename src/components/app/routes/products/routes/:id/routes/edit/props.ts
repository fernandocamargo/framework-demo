import { matches } from "@/components/app/components/modal/helpers/intent";

import { prepare } from "./helpers/product";

export default ({
  inert = false,
  intent,
  routes: {
    data,
    location: { search },
    navigate,
    outletContext,
  },
}) => ({
  ...prepare(data),
  inert,
  intent: intent ?? (matches(outletContext) ? outletContext : undefined),
  navigate,
  query: search,
});

export const sample = {
  brand: "North",
  category: "lighting",
  description: "Lamp",
  id: 1,
  images: [],
  price: 30,
  rating: 4,
  stock: 0,
  thumbnail: "",
  title: "Lamp A",
};
