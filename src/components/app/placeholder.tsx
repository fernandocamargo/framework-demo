export default ({ className, i18n: { brand, loading } }) => (
  <div className={className} aria-busy="true">
    <header>
      <h1>{brand}</h1>
    </header>
    <main aria-label={loading} id="main" />
  </div>
);
