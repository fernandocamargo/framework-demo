import { format } from "./helpers/rows";

export default ({
  data: { count, name, orders, page, pages, region },
  intl: { formatNumber },
}) => ({
  name,
  orders: Array.from(orders, format.bind(undefined, formatNumber)),
  page,
  pages,
  region,
  summary: { count, name, scope: region ? "some" : "all" },
});
