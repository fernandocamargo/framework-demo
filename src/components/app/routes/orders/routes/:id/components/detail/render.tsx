import { Button, Heading } from "react-aria-components";

import { CURRENCY } from "@/components/app/routes/orders/components/ledger/constants";
import { create } from "@/components/app/routes/orders/routes/:id/helpers/lines";

export default ({
  city,
  className,
  country,
  customer,
  i18n: { close: closeLabel, items, quantity, title, total: totalLabel },
  id,
  lines,
  postalCode,
  region,
  street,
  total: { text, value },
}) => (
  <>
    <article
      className={className}
      itemType="https://schema.org/Order"
      itemScope
    >
      <header>
        <hgroup>
          <Heading slot="title">
            <span itemProp="orderNumber">{title({ number: id })}</span>
          </Heading>
          <p itemProp="customer" itemType="https://schema.org/Person" itemScope>
            <span itemProp="name">{customer}</span>
          </p>
        </hgroup>
        <Button aria-label={closeLabel} slot="close">
          <span aria-hidden="true">×</span>
          {closeLabel}
        </Button>
      </header>
      <div
        itemProp="orderDelivery"
        itemType="https://schema.org/ParcelDelivery"
        itemScope
      >
        <address
          itemProp="deliveryAddress"
          itemType="https://schema.org/PostalAddress"
          itemScope
        >
          <span itemProp="streetAddress">{street}</span>{" "}
          <span itemProp="postalCode">{postalCode}</span>{" "}
          <span itemProp="addressLocality">{city}</span>,{" "}
          <span itemProp="addressRegion">{region}</span>{" "}
          <span itemProp="addressCountry">{country}</span>
        </address>
      </div>
      {!!lines.length && (
        <ol aria-label={items}>
          {lines.map(create.bind(undefined, quantity))}
        </ol>
      )}
      <p itemProp="acceptedOffer" itemType="https://schema.org/Offer" itemScope>
        <span>{totalLabel}</span>{" "}
        <data value={value} itemProp="price">
          {text}
        </data>
        <meta content={CURRENCY} itemProp="priceCurrency" />
      </p>
    </article>
  </>
);
