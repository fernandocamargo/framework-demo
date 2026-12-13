import { Link } from "react-router";

import { CURRENCY } from "@/components/app/routes/orders/components/ledger/constants";

export default ({
  city,
  className,
  customer,
  id,
  itemsText,
  number,
  price: { text, value },
  query = "",
  region,
}) => (
  <li className={className} itemType="https://schema.org/Order" itemScope>
    <Link
      to={{ pathname: `/orders/${id}`, search: query }}
      preventScrollReset
      viewTransition
    >
      <span itemProp="orderNumber">{number}</span>
    </Link>
    <span itemProp="customer" itemType="https://schema.org/Person" itemScope>
      <span itemProp="name">{customer}</span>
    </span>
    <span
      itemProp="orderDelivery"
      itemType="https://schema.org/ParcelDelivery"
      itemScope
    >
      <span
        itemProp="deliveryAddress"
        itemType="https://schema.org/PostalAddress"
        itemScope
      >
        <span itemProp="addressLocality">{city}</span>,{" "}
        <span itemProp="addressRegion">{region}</span>
      </span>
    </span>
    <span>{itemsText}</span>
    <span
      itemProp="acceptedOffer"
      itemType="https://schema.org/Offer"
      itemScope
    >
      <data value={value} itemProp="price">
        {text}
      </data>
      <meta content={CURRENCY} itemProp="priceCurrency" />
    </span>
  </li>
);
