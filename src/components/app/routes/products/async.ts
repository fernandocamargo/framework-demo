import { read } from "./helpers/query";

export default ({
  search: { category, order, page, q, sort },
  services: {
    products: { search },
  },
  signal,
}) => search(read({ category, order, page, q, sort }), signal);
