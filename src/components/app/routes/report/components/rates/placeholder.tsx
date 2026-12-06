export default ({ className, i18n: { loading } }) => (
  <section className={className} aria-busy="true">
    <output>{loading}</output>
  </section>
);
