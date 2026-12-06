import { CURRENCY } from "@/components/app/routes/orders/components/ledger/constants";
import {
  describe,
  format,
} from "@/components/app/routes/orders/routes/:id/helpers/lines";

export default ({
  intl: { formatNumber },
  routes: {
    data: {
      customer: {
        address: { city, country, postalCode, region, street },
        firstName,
        lastName,
      },
      id,
      lines,
      total,
    },
  },
}) => ({
  city,
  country,
  customer: describe(firstName, lastName),
  id,
  lines: Array.from(lines, format.bind(undefined, formatNumber)),
  postalCode,
  region,
  street,
  total: {
    text: formatNumber(total, { currency: CURRENCY, style: "currency" }),
    value: total,
  },
});
