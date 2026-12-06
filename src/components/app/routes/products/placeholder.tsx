export default ({ className, i18n: { loading, title } }) => (
  <section className={className} aria-busy="true">
    <header>
      <h2>{title}</h2>
      <p>{loading}</p>
    </header>
  </section>
);
