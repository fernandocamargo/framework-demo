import { Button, Heading } from "react-aria-components";
import { FocusScope } from "react-aria/FocusScope";

import Modal from "@/components/app/components/modal";
import { FOCUS } from "@/components/app/routes/products/constants";
import { FieldError } from "framework";

import Action from "./components/action";
import {
  choose,
  exceeds,
  renderCategories,
  renderExecutionSection,
  renderPlaceholderRows,
  renderPreviewSection,
  renderSelections,
  renderSteps,
  statusOf,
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
  handlers: { category, preview: previewRule, submit },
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
    events: { apply, back, close, confirm, next, retry, retryFailed },
    loadingProducts,
    previewing,
    settingRule,
    summary,
  },
}) => {
  const preview = choose(items, values);
  const overLimit = exceeds(priceChange, values);

  const { busy, dismiss, executing, reviewing, selecting } = statusOf(
    allowed,
    applying,
    choosing,
    confirmingLargeChange,
    loadingProducts,
    previewing,
    summary,
    close,
  );

  const stepItems = [
    { current: selecting, label: productsStep, step: 1 },
    { current: settingRule, label: ruleStep, step: 2 },
    { current: reviewing, label: previewStep, step: 3 },
    { current: applying, label: applyStep, step: 4 },
    { current: summary, label: summaryStep, step: 5 },
  ];

  return (
    <Modal
      labelledBy="bulk-price-title"
      onDismiss={dismiss}
      pathname="/products"
      fillOnMobile
    >
      <section
        className={className}
        aria-busy={busy}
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
        {renderSteps({ items: stepItems, step })}
        {!allowed && <p role="note">{none}</p>}
        <form aria-label={title} onSubmit={submit} noValidate>
          <fieldset disabled={busy} hidden={!selecting}>
            <legend>{selected}</legend>
            <label>
              {categoryLabel}
              <select field={categoryField} onChangeCapture={category}>
                <option value="">{all}</option>
                {renderCategories(categories)}
              </select>
            </label>
            {loadingProducts && (
              <>
                <output data-loading-text="">{loading}</output>
                {renderPlaceholderRows()}
              </>
            )}
            {error && (
              <div role="alert">
                <p>{loadFailed({ message: error })}</p>
                <Button onPress={retry}>{retryLabel}</Button>
              </div>
            )}
            {!loadingProducts && renderSelections(items, selectedField)}
          </fieldset>
          <fieldset disabled={applying} hidden={!settingRule}>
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
        {reviewing &&
          renderPreviewSection({
            after,
            allowed,
            apply,
            applyKey,
            applyLabel,
            back,
            backLabel,
            confirmingLargeChange,
            formatNumber,
            now,
            over,
            overLimit,
            preview,
            priceChange,
            product,
            ruleText,
            values,
          })}
        {confirmingLargeChange && (
          <FocusScope {...FOCUS}>
            <dialog aria-labelledby="bulk-large-title" role="alertdialog" open>
              <h3 id="bulk-large-title">
                {largeTitle({ limit: largeChangeAt })}
              </h3>
              <Button onPress={back}>{backPreview}</Button>
              <Action
                enabled={allowed && !overLimit}
                label={confirmLabel}
                run={confirm}
                shortcut={applyKey}
              />
            </dialog>
          </FocusScope>
        )}
        {executing &&
          renderExecutionSection({
            allowed,
            applying,
            close,
            done,
            formatNumber,
            progressLabel,
            queued,
            results,
            retryFailed,
            retryFailedLabel,
            summary,
            summaryLabel,
          })}
      </section>
    </Modal>
  );
};
