export default ({ className, i18n: { loading, title } }) => (
  <section className={className} aria-busy="true" aria-label={title}>
    <h3>{title}</h3>
    <p>
      <output data-loading-text="">{loading}</output>
    </p>
  </section>
);
