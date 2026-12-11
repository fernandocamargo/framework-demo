export default ({ className, i18n: { signIn }, popoverId }) => (
  <section className={className} aria-busy="true" aria-hidden="true" inert>
    {popoverId && (
      <button popoverTarget={popoverId} tabIndex={-1} type="button" disabled>
        {signIn}
      </button>
    )}
    <div id={popoverId} popover={popoverId ? "auto" : undefined} />
  </section>
);
