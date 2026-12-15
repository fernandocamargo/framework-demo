export default ({ className, i18n: { loading, title } }) => (
  <section className={className} aria-busy="true">
    <h2>{title}</h2>
    <p data-loading-text="">{loading}</p>
    <div aria-hidden="true" data-observatory-placeholder="">
      <div data-map-placeholder="" />
      <div data-atlas-placeholder="" />
      <div data-feed-placeholder="">
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>
    </div>
  </section>
);
