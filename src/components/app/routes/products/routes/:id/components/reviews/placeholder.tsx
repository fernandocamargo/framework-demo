export default ({ className, i18n: { label, loading } }) => (
  <section className={className} aria-busy="true" aria-label={label}>
    <h3>{loading}</h3>
    <div aria-hidden="true" />
  </section>
);
