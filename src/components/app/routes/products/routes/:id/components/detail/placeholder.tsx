import { Button, Heading } from "react-aria-components";

import { TITLE } from "@/components/app/routes/products/constants";

export default ({ className, i18n: { close, loading } }) => (
  <article
    className={className}
    aria-busy="true"
    itemType="https://schema.org/Product"
    itemScope
  >
    <header>
      <Heading data-loading-text="" id={TITLE} slot="title">
        {loading}
      </Heading>
      <Button aria-label={close} slot="close">
        <span aria-hidden="true">×</span>
        {close}
      </Button>
    </header>
    <div aria-hidden="true" className="react-aria-Group" inert>
      <div />
    </div>
    <p aria-hidden="true" data-slot="offer" inert>
      <span data-placeholder-bar="" />
      <span data-placeholder-bar="" />
    </p>
    <p aria-hidden="true" data-slot="description" inert>
      <span data-placeholder-bar="" />
      <span data-placeholder-bar="" />
    </p>
    <section aria-hidden="true" inert>
      <div />
    </section>
  </article>
);
