import { Button, Heading } from "react-aria-components";
import { FocusScope } from "react-aria/FocusScope";

import DeleteLink from "@/components/app/routes/products/components/delete-link";
import { TITLE } from "@/components/app/routes/products/routes/:id/constants";
import { FieldError } from "framework";

import Category from "./components/category";
import Save from "./components/save";
import { FOCUS } from "./constants";

export default ({
  acl: { allowed },
  className,
  defaults: { title: productTitle },
  forms: {
    product: {
      fields: {
        brand: brandField,
        category: categoryField,
        description: descriptionField,
        price: priceField,
        stock: stockField,
        title: titleField,
      },
    },
  },
  handlers: {
    close,
    discard,
    keepEditing,
    keepMine,
    save: saveViaKeyboard,
    submit,
    takeTheirs,
  },
  i18n: {
    cancel,
    close: closeLabel,
    conflict: { message: conflictMessage, mine, theirs },
    creating,
    discard: {
      discard: discardLabel,
      keep: keepLabel,
      text: questionText,
      title: questionTitle,
    },
    failed: failure,
    fields: {
      brand: brandLabel,
      category: categoryLabel,
      choose,
      description: descriptionLabel,
      price: priceLabel,
      stock: stockLabel,
      title: titleLabel,
    },
    keys: { save: saveKey },
    problems: {
      category: categoryProblem,
      price: priceProblem,
      priceMissing,
      priceNumber,
      stock: stockProblem,
      stockMissing,
      stockNumber,
      title: titleProblem,
    },
    readOnly,
    save,
    title,
  },
  id,
  query,
  state: {
    confirmingDiscard,
    conflict,
    context: { error },
    editing,
    failed,
    overwriting,
    saving,
  },
}) => (
  <section className={className}>
    <header>
      <Heading id={TITLE} slot="title">
        {id === undefined ? creating : title}
      </Heading>
      <Button
        aria-label={closeLabel}
        isDisabled={saving || overwriting}
        onPress={close}
      >
        <span aria-hidden="true">×</span>
        {closeLabel}
      </Button>
    </header>
    {!allowed && <p role="note">{readOnly}</p>}
    <form
      id="product-editor"
      aria-label={id === undefined ? creating : title}
      onSubmit={submit}
      noValidate
    >
      <fieldset
        disabled={
          !allowed || saving || overwriting || confirmingDiscard || conflict
        }
      >
        <label>
          {titleLabel}
          <input
            aria-describedby="product-title-error"
            field={titleField}
            pattern=".*\S.*"
            required
          />
        </label>
        <FieldError field={titleField} id="product-title-error">
          {titleProblem}
        </FieldError>
        <label>
          {descriptionLabel}
          <textarea field={descriptionField} rows={4} />
        </label>
        <Category
          choose={choose}
          field={categoryField}
          label={categoryLabel}
          problem={categoryProblem}
        />
        <label>
          {brandLabel}
          <input field={brandField} />
        </label>
        <label>
          {priceLabel}
          <input
            aria-describedby="product-price-error"
            field={priceField}
            min="0.01"
            placeholder="0.00"
            step="0.01"
            type="number"
            required
          />
        </label>
        <FieldError field={priceField} id="product-price-error">
          <span>{priceProblem}</span>
          <data value="valueMissing">{priceMissing}</data>
          <data value="badInput">{priceNumber}</data>
        </FieldError>
        <label>
          {stockLabel}
          <input
            aria-describedby="product-stock-error"
            field={stockField}
            min="0"
            placeholder="0"
            step="any"
            type="number"
            required
          />
        </label>
        <FieldError field={stockField} id="product-stock-error">
          <span>{stockProblem}</span>
          <data value="valueMissing">{stockMissing}</data>
          <data value="badInput">{stockNumber}</data>
        </FieldError>
      </fieldset>
      {failed && <p role="alert">{failure({ message: error })}</p>}
      {conflict ? (
        <FocusScope {...FOCUS}>
          <section
            aria-describedby="conflict-description"
            aria-label={title}
            role="alertdialog"
          >
            <p id="conflict-description">{conflictMessage}</p>
            <Button onPress={takeTheirs}>{theirs}</Button>
            <Button isDisabled={!allowed} onPress={keepMine}>
              {mine}
            </Button>
          </section>
        </FocusScope>
      ) : confirmingDiscard ? (
        <FocusScope {...FOCUS}>
          <section
            aria-describedby="discard-description"
            aria-labelledby="discard-title"
            role="alertdialog"
          >
            <h3 id="discard-title">{questionTitle}</h3>
            <p id="discard-description">{questionText}</p>
            <Button onPress={keepEditing}>{keepLabel}</Button>
            <Button onPress={discard}>{discardLabel}</Button>
          </section>
        </FocusScope>
      ) : (
        <footer>
          {id !== undefined && (
            <DeleteLink id={id} query={query} title={productTitle} />
          )}
          <Button isDisabled={saving || overwriting} onPress={close}>
            {cancel}
          </Button>
          {allowed && (
            <Save
              enabled={editing || failed}
              saving={saving || overwriting}
              label={save}
              shortcut={saveKey}
              submit={saveViaKeyboard}
            />
          )}
        </footer>
      )}
    </form>
  </section>
);
