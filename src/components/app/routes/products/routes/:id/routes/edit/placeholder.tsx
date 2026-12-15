import { Button, Heading } from "react-aria-components";

import { TITLE } from "@/components/app/routes/products/constants";

export default ({
  className,
  i18n: {
    cancel,
    close,
    fields: { brand, category, description, price, stock, title },
    loading,
    save,
  },
}) => (
  <section className={className} aria-busy="true">
    <header>
      <Heading data-loading-text="" id={TITLE} slot="title">
        {loading}
      </Heading>
      <Button aria-label={close} slot="close">
        <span aria-hidden="true">×</span>
        {close}
      </Button>
    </header>
    <fieldset aria-hidden="true" inert>
      <label>
        <span data-interim-static="">{title}</span>
        <input tabIndex={-1} type="text" value="" readOnly />
      </label>
      <label>
        <span data-interim-static="">{description}</span>
        <textarea tabIndex={-1} value="" readOnly />
      </label>
      <label>
        <span data-interim-static="">{category}</span>
        <select aria-label={loading} tabIndex={-1} disabled />
      </label>
      <label>
        <span data-interim-static="">{brand}</span>
        <input tabIndex={-1} type="text" value="" readOnly />
      </label>
      <label>
        <span data-interim-static="">{price}</span>
        <input tabIndex={-1} type="text" value="" readOnly />
      </label>
      <label>
        <span data-interim-static="">{stock}</span>
        <input tabIndex={-1} type="text" value="" readOnly />
      </label>
    </fieldset>
    <footer aria-hidden="true" inert>
      <button tabIndex={-1} type="button" disabled>
        {cancel}
      </button>
      <button tabIndex={-1} type="button" disabled>
        {save}
      </button>
    </footer>
  </section>
);
