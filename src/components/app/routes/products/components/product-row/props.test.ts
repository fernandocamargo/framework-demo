import { intlOf, make } from "framework/testing";

import { find } from "./mocks";
import prepare from "./props";

export function checkFormatting() {
  const english = make(prepare, {
    intl: intlOf("en-US"),
    product: find(0),
  });

  const portuguese = make(prepare, {
    intl: intlOf("pt-BR"),
    product: find(0),
  });

  expect(english).toMatchObject({
    href: "/products/1",
    price: { text: "$30.00", value: 30 },
    rating: { text: "4.5", value: 4.5 },
    stock: { availability: "https://schema.org/OutOfStock", count: 0 },
  });
  expect(portuguese.price.text).toMatch(/US\$\s30,00/);
  expect(portuguese.rating.text).toBe("4,5");
  expect(make(prepare, { intl: intlOf(), product: find(1) }).stock.level).toBe(
    "low",
  );
  expect(make(prepare, { intl: intlOf(), product: find(2) }).stock.level).toBe(
    "in",
  );
  expect(find.bind(undefined, 99)).toThrow("Missing product fixture 99.");
}

test(
  "rows format money and ratings for the locale and classify their read only stock",
  checkFormatting,
);
