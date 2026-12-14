export default ({ className, i18n: { title } }) => (
  <section
    className={className}
    aria-busy="true"
    aria-labelledby="orders-title"
  >
    <header>
      <h2 id="orders-title">{title}</h2>
    </header>
    <div aria-busy="true" data-orders-placeholder="">
      <ul aria-hidden="true">
        <li />
        <li />
        <li />
        <li />
        <li />
      </ul>
    </div>
  </section>
);
