export default ({ className, i18n: { loading, seismic, title, trams } }) => (
  <section className={className} aria-busy="true">
    <h2>{title}</h2>
    <output>{loading}</output>
    <section>
      <h3>{trams}</h3>
      <figure aria-hidden="true" />
    </section>
    <section>
      <h3>{seismic}</h3>
      <figure aria-hidden="true" />
    </section>
  </section>
);
