export default ({ className, i18n: { label, loading } }) => (
  <section className={className} aria-busy="true" aria-label={label}>
    <header>
      <output>{loading}</output>
    </header>
    <ul aria-hidden="true">
      <li />
      <li />
      <li />
      <li />
      <li />
      <li />
    </ul>
  </section>
);
