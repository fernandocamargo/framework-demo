import { create } from "./helpers/reviews";

export default ({ data: reviews, intl: { formatDate } }) =>
  create(formatDate, reviews);
