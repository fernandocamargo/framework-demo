import {
  AVAILABILITY,
  classify,
  CURRENCY,
  formatMoney,
} from "@/components/app/routes/stock/helpers/format";

export default ({
  intl: { formatNumber },
  product: { brand = "", category, id, price, rating, stock, thumbnail, title },
  query = "",
}) => ({
  brand,
  category,
  currency: CURRENCY,
  href: `/products/${id}`,
  id,
  price: { text: formatMoney(formatNumber, price), value: price },
  query,
  rating: {
    text: formatNumber(rating, {
      maximumFractionDigits: 1,
      minimumFractionDigits: 1,
    }),
    value: rating,
  },
  stock: {
    availability: AVAILABILITY[classify(stock)],
    count: stock,
    level: classify(stock),
  },
  thumbnail,
  title,
});
