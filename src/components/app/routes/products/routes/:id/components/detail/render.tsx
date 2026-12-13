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
  handlers: { next, previous, select },
  i18n: {
    close,
    pictures: {
      counter,
      label,
      next: nextLabel,
      picture,
      previous: previousLabel,
    },
    stock: describe,
  },
  images,
  price: { text, value },
  state: {
    context: { index },
  },
  stock: { availability, count, level },
  thumbnails,
  title,
}) => {
  const total = images.length;
  const active = total > 0 ? Math.min(index, total - 1) : 0;
  const current = images[active];

  return (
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
      {current && (
        <Group aria-label={label}>
          <figure>
            <div>
              <img
                alt={picture({ index: active + 1, title })}
                decoding="sync"
                itemProp="image"
                src={current}
              />
            </div>
            {total > 1 && (
              <figcaption>
                <Button
                  aria-label={previousLabel}
                  onPress={previous}
                  type="button"
                >
                  <span aria-hidden="true">←</span>
                </Button>
                <output aria-live="polite">
                  {counter({ current: active + 1, total })}
                </output>
                <Button aria-label={nextLabel} onPress={next} type="button">
                  <span aria-hidden="true">→</span>
                </Button>
              </figcaption>
            )}
          </figure>
          {thumbnails.length > 0 && (
            <ul>
              {thumbnails.map(
                render.bind(undefined, picture, title, active, select),
              )}
            </ul>
          )}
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
  );
};
