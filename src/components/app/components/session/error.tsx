export default ({
  className,
  i18n: { close, failed, guest, message, retry },
  popoverId,
  resetErrorBoundary,
}) => (
  <section className={className} aria-label={guest} role="alert">
    {popoverId ? (
      <button popoverTarget={popoverId} type="button">
        {failed}
      </button>
    ) : (
      <span>{failed}</span>
    )}
    <button onClick={resetErrorBoundary} type="button">
      {retry}
    </button>
    <div id={popoverId} popover={popoverId ? "auto" : undefined}>
      {popoverId && (
        <header>
          <h2>{guest}</h2>
          <button
            aria-label={close}
            popoverTarget={popoverId}
            popoverTargetAction="hide"
            type="button"
          >
            <span aria-hidden="true">×</span>
            {close}
          </button>
        </header>
      )}
      <p className="message">{message}</p>
    </div>
  </section>
);
