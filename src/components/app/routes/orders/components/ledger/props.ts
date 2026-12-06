import { format } from "./helpers/rows";

export default ({
  intl: { formatNumber },
  routes: {
    data: { count, name, orders, page, pages, region },
  },
}) => ({
  name,
  orders: Array.from(orders, format.bind(undefined, formatNumber)),
  page,
  pages,
  region,
  summary: { count, name, scope: region ? "some" : "all" },
});
