export default ({
  className,
  error: { message },
  i18n: { failed, retry },
  resetErrorBoundary,
}) => (
  <section className={className} role="alert">
    <span>{failed({ message })}</span>
    <button onClick={resetErrorBoundary} type="button">
      {retry}
    </button>
  </section>
);
