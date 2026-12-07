import { Button, Heading } from "react-aria-components";

import { TITLE } from "@/components/app/routes/products/routes/:id/constants";

export default ({
  className,
  i18n: {
    cancel,
    close,
    fields: {
      brand,
      category,
      choose,
      description,
      price,
      stock,
      title: titleLabel,
    },
    loading,
    save,
    title,
  },
}) => (
  <section className={className} aria-busy="true">
    <header>
      <Heading id={TITLE} slot="title">
        {title}
      </Heading>
      <Button aria-label={close} slot="close">
        <span aria-hidden="true">×</span>
        {close}
      </Button>
    </header>
    <form aria-label={title}>
      <fieldset disabled>
        <label>
          {titleLabel}
          <input />
        </label>
        <label>
          {description}
          <textarea rows={4} />
        </label>
        <label>
          {category}
          <select>
            <option>{choose}</option>
          </select>
        </label>
        <label>
          {brand}
          <input />
        </label>
        <label>
          {price}
          <input type="number" />
        </label>
        <label>
          {stock}
          <input type="number" />
        </label>
      </fieldset>
      <footer>
        <output>{loading}</output>
        <Button isDisabled>{cancel}</Button>
        <Button isDisabled>{save}</Button>
      </footer>
    </form>
  </section>
);
