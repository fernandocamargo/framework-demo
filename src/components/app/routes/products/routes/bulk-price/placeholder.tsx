import { Button, Heading } from "react-aria-components";

import Modal from "@/components/app/components/modal";

import { renderPlaceholderRows, renderSteps } from "./helpers/view";

export default ({
  className,
  i18n: {
    choose: { all, category, selected },
    close,
    step,
    steps: { apply, preview, products, rule, summary },
    title,
  },
}) => (
  <Modal labelledBy="bulk-price-title" pathname="/products" fillOnMobile>
    <section className={className} aria-busy="true">
      <header>
        <Heading id="bulk-price-title" slot="title">
          {title}
        </Heading>
        <Button aria-label={close} slot="close">
          <span aria-hidden="true">×</span>
          {close}
        </Button>
      </header>
      {renderSteps({
        items: [
          { current: true, label: products, step: 1 },
          { current: false, label: rule, step: 2 },
          { current: false, label: preview, step: 3 },
          { current: false, label: apply, step: 4 },
          { current: false, label: summary, step: 5 },
        ],
        step,
      })}
      <form aria-label={title}>
        <fieldset disabled>
          <legend>{selected}</legend>
          <label>
            {category}
            <select aria-label={category} tabIndex={-1} disabled>
              <option>{all}</option>
            </select>
          </label>
          {renderPlaceholderRows()}
        </fieldset>
      </form>
    </section>
  </Modal>
);
