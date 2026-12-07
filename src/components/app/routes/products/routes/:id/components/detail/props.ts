import { format } from "@/components/app/routes/products/components/product-row/helpers/category";
import { select } from "@/components/app/routes/products/routes/:id/helpers/images";
import {
  AVAILABILITY,
  classify,
  CURRENCY,
  formatMoney,
} from "@/components/app/routes/stock/helpers/format";

export default ({
  intl: { formatNumber },
  routes: {
    data: {
      brand = "",
      category,
      description,
      images,
      price,
      stock,
      thumbnail,
      title,
    },
  },
}) => ({
  brand,
  category: format(category),
  currency: CURRENCY,
  description,
  images: select(images, thumbnail),
  price: { text: formatMoney(formatNumber, price), value: price },
  stock: {
    availability: AVAILABILITY[classify(stock)],
    count: stock,
    level: classify(stock),
  },
  title,
});
