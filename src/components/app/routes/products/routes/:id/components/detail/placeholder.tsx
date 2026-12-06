import { Button, Heading } from "react-aria-components";

import { TITLE } from "@/components/app/routes/products/routes/:id/constants";

export default ({ i18n: { close, loading } }) => (
  <>
    <Button slot="close">{close}</Button>
    <article aria-busy="true" itemType="https://schema.org/Product" itemScope>
      <header>
        <Heading id={TITLE} slot="title">
          {loading}
        </Heading>
      </header>
      <div aria-hidden="true" />
    </article>
  </>
);
