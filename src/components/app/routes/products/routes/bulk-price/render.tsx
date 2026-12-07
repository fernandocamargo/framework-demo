import { Button, Heading } from "react-aria-components";
import { FocusScope } from "react-aria/FocusScope";

import Modal from "@/components/app/components/modal";
import { FOCUS } from "@/components/app/routes/products/routes/:id/routes/edit/constants";
import { FieldError } from "framework";

import Action from "./components/action";
import {
  choose,
  count,
  countFailures,
  describeRule,
  exceeds,
  renderCategories,
  renderPreview,
  renderResult,
  renderSelection,
} from "./helpers/view";

export default ({
  acl: { allowed },
  categories,
  className,
  flags: { largeChangeAt },
  forms: {
    change: {
      fields: {
        category: categoryField,
        direction: directionField,
        percent: percentField,
        selected: selectedField,
      },
    },
  },
  handlers: {
    apply,
    back,
    category,
    close,
    confirm,
    next,
    preview: previewRule,
    retry,
    retryFailed,
    submit,
  },
  i18n: {
    back: backLabel,
    choose: {
      all,
      category: categoryLabel,
      failed: loadFailed,
      loading,
      next: nextRule,
      retry: retryLabel,
      selected,
    },
    close: closeLabel,
    done,
    keys: { apply: applyKey, next: nextKey },
    large: { back: backPreview, confirm: confirmLabel, title: largeTitle },
    limits: { none, over },
    preview: { after, apply: applyLabel, now, product },
    problems,
    progress: { label: progressLabel },
    retryFailed: retryFailedLabel,
    rule: {
      by,
      decrease,
      direction,
      increase,
      next: nextPreview,
      text: ruleText,
    },
    step,
    steps: {
      apply: applyStep,
      preview: previewStep,
      products: productsStep,
      rule: ruleStep,
      summary: summaryStep,
    },
    summary: summaryLabel,
    title,
  },
  intl: { formatNumber },
  priceChange,
  state: {
    applying,
    choosing,
    confirmingLargeChange,
    context: {
      error,
      items,
      queue: { length: queued },
      results,
      values,
    },
    loadingProducts,
    previewing,
    settingRule,
    summary,
  },
}) => {
  const preview = choose(items, values);

  return (
    <Modal
      labelledBy="bulk-price-title"
      onDismiss={allowed || applying ? close : undefined}
      pathname="/products"
    >
      <section
        className={className}
        aria-busy={loadingProducts || applying}
        itemType="https://schema.org/ReplaceAction"
        itemScope
      >
        <header>
          <Heading id="bulk-price-title" slot="title">
            <span itemProp="name">{title}</span>
          </Heading>
          <Button aria-label={closeLabel} isDisabled={applying} onPress={close}>
            <span aria-hidden="true">×</span>
            {closeLabel}
          </Button>
        </header>
        <ol>
          <li
            aria-label={step({ count: 5, label: productsStep, step: 1 })}
            aria-current={choosing || loadingProducts ? "step" : undefined}
          >
            {productsStep}
          </li>
          <li
            aria-label={step({ count: 5, label: ruleStep, step: 2 })}
            aria-current={settingRule ? "step" : undefined}
          >
            {ruleStep}
          </li>
          <li
            aria-label={step({ count: 5, label: previewStep, step: 3 })}
            aria-current={
              previewing || confirmingLargeChange ? "step" : undefined
            }
          >
            {previewStep}
          </li>
          <li
            aria-label={step({ count: 5, label: applyStep, step: 4 })}
            aria-current={applying ? "step" : undefined}
          >
            {applyStep}
          </li>
          <li
            aria-label={step({ count: 5, label: summaryStep, step: 5 })}
            aria-current={summary ? "step" : undefined}
          >
            {summaryStep}
          </li>
        </ol>
        {!allowed && <p role="note">{none}</p>}
        <form aria-label={title} onSubmit={submit} noValidate>
          <fieldset
            hidden={!choosing && !loadingProducts}
            disabled={loadingProducts || applying}
          >
            <legend>{selected}</legend>
            <label>
              {categoryLabel}
              <select field={categoryField} onChangeCapture={category}>
                <option value="">{all}</option>
                {renderCategories(categories)}
              </select>
            </label>
            {loadingProducts && <output>{loading}</output>}
            {loadingProducts && (
              <ul aria-hidden="true">
                <li />
                <li />
                <li />
                <li />
                <li />
              </ul>
            )}
            {error && (
              <div role="alert">
                <p>{loadFailed({ message: error })}</p>
                <Button onPress={retry}>{retryLabel}</Button>
              </div>
            )}
            {!loadingProducts && (
              <>
                {" "}
                {!!items.length && (
                  <div>
                    {items.map(renderSelection.bind(undefined, selectedField))}
                  </div>
                )}
              </>
            )}
          </fieldset>
          <fieldset hidden={!settingRule} disabled={applying}>
            <label>
              {direction}
              <select field={directionField}>
                <option value="decrease">{decrease}</option>
                <option value="increase">{increase}</option>
              </select>
            </label>
            <label>
              {by}
              <input
                field={percentField}
                min="0"
                step="any"
                type="number"
                required
              />
            </label>
            <FieldError field={percentField}>{problems}</FieldError>
          </fieldset>
          {choosing && (
            <footer>
              <Action label={nextRule} run={next} shortcut={nextKey} enabled />
            </footer>
          )}
          {settingRule && (
            <footer>
              <Button onPress={back}>{backLabel}</Button>
              <Action
                label={nextPreview}
                run={previewRule}
                shortcut={nextKey}
                enabled
                submit
              />
            </footer>
          )}
        </form>
        {(previewing || confirmingLargeChange) && (
          <>
            <p>
              <strong>{describeRule(ruleText, values)}</strong>
            </p>
            <table>
              <thead>
                <tr>
                  <th scope="col">{product}</th>
                  <th scope="col">{now}</th>
                  <th scope="col">{after}</th>
                </tr>
              </thead>
              {!!preview.length && (
                <tbody>
                  {preview.map(
                    renderPreview.bind(undefined, formatNumber, values),
                  )}
                </tbody>
              )}
            </table>
            {exceeds(priceChange, values) && (
              <p role="note">{over({ limit: priceChange ?? 0 })}</p>
            )}
            {confirmingLargeChange ? (
              <FocusScope {...FOCUS}>
                <section aria-labelledby="bulk-large-title" role="alertdialog">
                  <h3 id="bulk-large-title">
                    {largeTitle({ limit: largeChangeAt })}
                  </h3>
                  <Button onPress={back}>{backPreview}</Button>
                  <Action
                    enabled={allowed && !exceeds(priceChange, values)}
                    label={confirmLabel}
                    run={confirm}
                    shortcut={applyKey}
                  />
                </section>
              </FocusScope>
            ) : (
              <footer>
                <Button onPress={back}>{backLabel}</Button>
                {allowed && (
                  <Action
                    enabled={!exceeds(priceChange, values)}
                    label={applyLabel({ count: preview.length })}
                    run={apply}
                    shortcut={applyKey}
                  />
                )}
              </footer>
            )}
          </>
        )}
        {(applying || summary) && (
          <>
            {applying && (
              <progress
                aria-label={progressLabel}
                max={count(results) + queued}
                value={count(results)}
              />
            )}
            {summary && (
              <output>
                {summaryLabel({
                  changed: count(results) - countFailures(results),
                  failed: countFailures(results),
                })}
              </output>
            )}
            {!!results.length && (
              <ul>{results.map(renderResult.bind(undefined, formatNumber))}</ul>
            )}
            {summary && (
              <footer>
                {allowed && countFailures(results) > 0 && (
                  <Button onPress={retryFailed}>
                    {retryFailedLabel({ count: countFailures(results) })}
                  </Button>
                )}
                <Button onPress={close}>{done}</Button>
              </footer>
            )}
          </>
        )}
      </section>
    </Modal>
  );
};
