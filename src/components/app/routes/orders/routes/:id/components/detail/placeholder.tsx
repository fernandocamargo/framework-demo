import { Button, Heading } from "react-aria-components";

export default ({ className, i18n: { close, loading, total } }) => (
  <article className={className} aria-busy="true">
    <header>
      <Heading data-loading-text="" slot="title">
        {loading}
      </Heading>
      <Button aria-label={close} slot="close">
        <span aria-hidden="true">×</span>
        {close}
      </Button>
    </header>
    <div aria-hidden="true" data-slot="delivery" inert>
      <span data-placeholder-bar="" />
      <span data-placeholder-bar="" />
    </div>
    <ol aria-hidden="true" inert>
      <li />
      <li />
      <li />
    </ol>
    <p aria-hidden="true" data-slot="total" inert>
      <span data-interim-static="">{total}</span>
      <span data-placeholder-bar="" />
    </p>
  </article>
);
