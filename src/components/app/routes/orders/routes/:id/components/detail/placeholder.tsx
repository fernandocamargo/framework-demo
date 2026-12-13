import { Button, Heading } from "react-aria-components";

export default ({ className, i18n: { close, loading } }) => (
  <article className={className} aria-busy="true">
    <header>
      <Heading slot="title">{loading}</Heading>
      <Button aria-label={close} slot="close">
        <span aria-hidden="true">×</span>
        {close}
      </Button>
    </header>
    <div aria-hidden="true" data-slot="delivery" inert>
      <span>Street address and city</span>
      <span>Country</span>
    </div>
    <ol aria-hidden="true" inert>
      <li />
      <li />
      <li />
    </ol>
    <p aria-hidden="true" data-slot="total" inert>
      <span>Total</span>
      <span>$000.00</span>
    </p>
  </article>
);
