export default ({
  handlers: { download },
  i18n: { label },
  pending: { download: downloading },
  rows: { length },
}) => (
  <button
    aria-busy={downloading}
    aria-disabled={downloading ? "true" : undefined}
    className=""
    data-pending={downloading ? "true" : undefined}
    disabled={!length}
    onClick={downloading ? undefined : download}
    type="button"
  >
    {label}
  </button>
);
