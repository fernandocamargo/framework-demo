import { Button } from "react-aria-components";
import { Link } from "react-router";

import DeleteLink from "@/components/app/routes/products/components/delete-link";
import { render } from "@/components/app/routes/products/components/product-row/helpers/buttons";

export default ({
  acl: { allowed },
  brand,
  category,
  className,
  currency,
  flags: { stockCount },
  handlers: { addOne, removeOne },
  href,
  i18n: { add, edit, rated, remove, stock: describe },
  id,
  pending: { addOne: adding, removeOne: removing },
  price: { text: priceText, value: price },
  query,
  rating: { text: ratingText, value: rating },
  stock: { availability, count, level },
  thumbnail,
  title,
}) => (
  <li
    className={className}
    data-interim-still=""
    data-render-skin="monolith"
    itemProp="itemListElement"
    itemType="https://schema.org/Product"
    itemScope
  >
    <div className="head">
      {thumbnail && (
        <figure>
          <img
            alt=""
            height="56"
            itemProp="image"
            loading="lazy"
            src={thumbnail}
            width="56"
          />
        </figure>
      )}
      <hgroup>
        <h3 itemProp="name">
          <Link to={{ pathname: href, search: query }} preventScrollReset>
            {title}
          </Link>
        </h3>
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
      {rating > 0 && (
        <span
          title={rated({ rating: ratingText })}
          itemProp="aggregateRating"
          itemType="https://schema.org/AggregateRating"
          itemScope
        >
          <data itemProp="ratingValue" value={rating}>
            {ratingText}
          </data>
          <meta content="5" itemProp="bestRating" />
        </span>
      )}
    </div>
    <div
      className="metrics"
      itemProp="offers"
      itemType="https://schema.org/Offer"
      itemScope
    >
      <data itemProp="price" value={price}>
        {priceText}
      </data>
      <div className="actuator">
        <link href={availability} itemProp="availability" />
        {Boolean(stockCount) && (
          <Button
            aria-label={remove}
            isDisabled={count === 0 || adding}
            render={render}
            isPending={removing}
            onPress={removeOne}
            type="button"
          >
            −
          </Button>
        )}
        <data itemProp="inventoryLevel" value={count}>
          {describe({ count, level })}
        </data>
        {Boolean(stockCount) && (
          <Button
            render={render}
            aria-label={add}
            isDisabled={removing}
            isPending={adding}
            onPress={addOne}
            type="button"
          >
            +
          </Button>
        )}
      </div>
      <meta content={currency} itemProp="priceCurrency" />
    </div>
    <div className="actions">
      {allowed && (
        <Link
          to={{ pathname: `${href}/edit`, search: query }}
          preventScrollReset
        >
          {edit}
        </Link>
      )}
      <DeleteLink id={id} query={query} title={title} />
    </div>
  </li>
);
