import { Button, Heading } from "react-aria-components";

import { TITLE } from "@/components/app/routes/products/routes/:id/constants";

export default ({ i18n: { close, loading } }) => (
  <>
    <article aria-busy="true" itemType="https://schema.org/Product" itemScope>
      <header>
        <Heading id={TITLE} slot="title">
          {loading}
        </Heading>
        <Button aria-label={close} slot="close">
          <span aria-hidden="true">×</span>
          {close}
        </Button>
      </header>
      <div aria-hidden="true" />
    </article>
  </>
);
