export default ({ className, i18n: { loading } }) => (
  <section className={className} aria-busy="true">
    <output>{loading}</output>
    <ul aria-hidden="true">
      <li />
      <li />
      <li />
      <li />
      <li />
    </ul>
  </section>
);
