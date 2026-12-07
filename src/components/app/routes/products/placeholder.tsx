export default ({ className, i18n: { loading, title } }) => (
  <section className={className} aria-busy="true">
    <header>
      <h2>{title}</h2>
      <p>{loading}</p>
    </header>
    <ul aria-hidden="true">
      <li />
      <li />
      <li />
      <li />
      <li />
    </ul>
  </section>
);
