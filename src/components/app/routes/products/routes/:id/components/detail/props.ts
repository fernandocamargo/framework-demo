import { format } from "@/components/app/routes/products/components/product-row/helpers/category";
import { select } from "@/components/app/routes/products/routes/:id/helpers/images";
import {
  AVAILABILITY,
  classify,
  CURRENCY,
  formatMoney,
} from "@/components/app/routes/stock/helpers/format";

export default ({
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
  intl: { formatNumber },
}) => {
  const gallery = select(images, thumbnail);

  return {
    brand,
    category: format(category),
    currency: CURRENCY,
    description,
    images: gallery,
    price: { text: formatMoney(formatNumber, price), value: price },
    stock: {
      availability: AVAILABILITY[classify(stock)],
      count: stock,
      level: classify(stock),
    },
    thumbnails: gallery.length > 1 ? gallery : [],
    title,
  };
};
