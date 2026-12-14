import { Link } from "react-router";

export default ({
  className,
  id,
  quantity,
  quantityText,
  thumbnail,
  title,
  total,
}) => (
  <li
    className={className}
    itemProp="orderedItem"
    itemType="https://schema.org/OrderItem"
    itemScope
  >
    <data itemProp="orderQuantity" value={quantity}>
      {quantityText}
    </data>
    <span
      itemProp="orderedItem"
      itemType="https://schema.org/Product"
      itemScope
    >
      <figure>
        <img alt="" itemProp="image" loading="lazy" src={thumbnail} />
      </figure>
      <Link to={`/products/${id}`} preventScrollReset>
        <span itemProp="name">{title}</span>
      </Link>
    </span>
    <span>{total}</span>
  </li>
);
