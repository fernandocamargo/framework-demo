import { Button, Group, Heading } from "react-aria-components";

import Reviews from "@/components/app/routes/products/routes/:id/components/reviews";
import { TITLE } from "@/components/app/routes/products/routes/:id/constants";
import { render } from "@/components/app/routes/products/routes/:id/helpers/pictures";

export default ({
  brand,
  category,
  className,
  currency,
  description,
  i18n: {
    close,
    pictures: { label, picture },
    stock: describe,
  },
  images,
  price: { text, value },
  stock: { availability, count, level },
  title,
}) => (
  <>
    <article
      className={className}
      itemType="https://schema.org/Product"
      itemScope
    >
      <header>
        <hgroup>
          <Heading id={TITLE} slot="title">
            <span itemProp="name">{title}</span>
          </Heading>
          <p>
            {brand && (
              <span
                itemProp="brand"
                itemType="https://schema.org/Brand"
                itemScope
              >
                <span itemProp="name">{brand}</span>
              </span>
            )}
            {brand && category && " · "}
            {category && <span itemProp="category">{category}</span>}
          </p>
        </hgroup>
        <Button aria-label={close} slot="close">
          <span aria-hidden="true">×</span>
          {close}
        </Button>
      </header>
      {images.length > 0 && (
        <Group aria-label={label} tabIndex={0}>
          <ul>{images.map(render.bind(undefined, picture, title))}</ul>
        </Group>
      )}
      <p itemProp="offers" itemType="https://schema.org/Offer" itemScope>
        <data value={value} itemProp="price">
          {text}
        </data>
        <meta content={currency} itemProp="priceCurrency" />
        <link href={availability} itemProp="availability" />
        <data itemProp="inventoryLevel" value={count}>
          {describe({ count, level })}
        </data>
      </p>
      <p itemProp="description">{description}</p>
      <Reviews />
    </article>
  </>
);
