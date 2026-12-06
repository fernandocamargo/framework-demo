import { create } from "./helpers/reviews";

export default ({ intl: { formatDate }, routes: { data: reviews } }) =>
  create(formatDate, reviews);
