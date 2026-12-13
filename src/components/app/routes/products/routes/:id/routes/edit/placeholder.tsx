import { Button, Heading } from "react-aria-components";

import { TITLE } from "@/components/app/routes/products/routes/:id/constants";

export default ({ className, i18n: { close, loading } }) => (
  <section className={className} aria-busy="true">
    <header>
      <Heading id={TITLE} slot="title">
        {loading}
      </Heading>
      <Button aria-label={close} slot="close">
        <span aria-hidden="true">×</span>
        {close}
      </Button>
    </header>
    <fieldset aria-hidden="true" inert>
      <label>
        <span>Title</span>
        <input tabIndex={-1} type="text" value="" readOnly />
      </label>
      <label>
        <span>Description</span>
        <textarea tabIndex={-1} value="" readOnly />
      </label>
      <label>
        <span>Category</span>
        <select aria-label={loading} tabIndex={-1} disabled />
      </label>
      <label>
        <span>Brand</span>
        <input tabIndex={-1} type="text" value="" readOnly />
      </label>
      <label>
        <span>Price</span>
        <input tabIndex={-1} type="text" value="" readOnly />
      </label>
      <label>
        <span>Stock</span>
        <input tabIndex={-1} type="text" value="" readOnly />
      </label>
    </fieldset>
    <footer aria-hidden="true" inert>
      <button tabIndex={-1} type="button" disabled>
        Cancel
      </button>
      <button tabIndex={-1} type="button" disabled>
        Save
      </button>
    </footer>
  </section>
);
