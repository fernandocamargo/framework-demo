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
      stock: stockProblem,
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
}) => {
  const busy = saving || overwriting;
  const heading = id === undefined ? creating : title;

  return (
    <section className={className}>
      <header>
        <Heading id={TITLE} slot="title">
          {heading}
        </Heading>
        <Button aria-label={closeLabel} isDisabled={busy} onPress={close}>
          <span aria-hidden="true">×</span>
          {closeLabel}
        </Button>
      </header>
      {!allowed && <p role="note">{readOnly}</p>}
      <form
        aria-label={heading}
        id="product-editor"
        onSubmit={submit}
        noValidate
      >
        <fieldset disabled={!allowed || busy || confirmingDiscard || conflict}>
          <label>
            {titleLabel}
            <input field={titleField} required />
          </label>
          <FieldError field={titleField}>{titleProblem}</FieldError>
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
              field={priceField}
              min="0.01"
              step="0.01"
              type="number"
              required
            />
          </label>
          <FieldError field={priceField}>{priceProblem}</FieldError>
          <label>
            {stockLabel}
            <input field={stockField} min="0" step="1" type="number" required />
          </label>
          <FieldError field={stockField}>{stockProblem}</FieldError>
        </fieldset>
        {failed && <p role="alert">{failure({ message: error })}</p>}
        {conflict ? (
          <FocusScope {...FOCUS}>
            <dialog
              aria-describedby="conflict-description"
              aria-label={title}
              role="alertdialog"
              open
            >
              <p id="conflict-description">{conflictMessage}</p>
              <Button onPress={takeTheirs}>{theirs}</Button>
              <Button isDisabled={!allowed} onPress={keepMine}>
                {mine}
              </Button>
            </dialog>
          </FocusScope>
        ) : confirmingDiscard ? (
          <FocusScope {...FOCUS}>
            <dialog
              aria-describedby="discard-description"
              aria-labelledby="discard-title"
              role="alertdialog"
              open
            >
              <h3 id="discard-title">{questionTitle}</h3>
              <p id="discard-description">{questionText}</p>
              <Button onPress={keepEditing}>{keepLabel}</Button>
              <Button onPress={discard}>{discardLabel}</Button>
            </dialog>
          </FocusScope>
        ) : (
          <footer>
            {id !== undefined && (
              <DeleteLink id={id} query={query} title={productTitle} />
            )}
            <Button isDisabled={busy} onPress={close}>
              {cancel}
            </Button>
            {allowed && (
              <Save
                enabled={editing || failed}
                label={save}
                saving={busy}
                shortcut={saveKey}
                submit={saveViaKeyboard}
              />
            )}
          </footer>
        )}
      </form>
    </section>
  );
};
