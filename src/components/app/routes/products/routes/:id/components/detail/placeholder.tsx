import { Button, Heading } from "react-aria-components";

import { TITLE } from "@/components/app/routes/products/routes/:id/constants";

export default ({ className, i18n: { close, loading, title } }) => (
  <>
    <article
      className={className}
      aria-busy="true"
      itemType="https://schema.org/Product"
      itemScope
    >
      <header>
        <Heading id={TITLE} slot="title">
          {title}
        </Heading>
        <Button aria-label={close} slot="close">
          <span aria-hidden="true">×</span>
          {close}
        </Button>
      </header>
      <div aria-hidden="true" />
      <output>{loading}</output>
    </article>
  </>
);
