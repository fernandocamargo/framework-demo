import { Button, Heading } from "react-aria-components";

import { TITLE } from "@/components/app/routes/products/routes/:id/constants";

export default ({ i18n: { close, loading } }) => (
  <section aria-busy="true">
    <header>
      <Heading id={TITLE} slot="title">
        {loading}
      </Heading>
      <Button aria-label={close} slot="close">
        <span aria-hidden="true">×</span>
        {close}
      </Button>
    </header>
  </section>
);
