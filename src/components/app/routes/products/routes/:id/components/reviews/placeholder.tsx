export default ({ className, i18n: { label, loading } }) => (
  <section className={className} aria-busy="true" aria-label={label}>
    <header>
      <h3>{label}</h3>
      <output>{loading}</output>
    </header>
    <div aria-hidden="true" />
  </section>
);
