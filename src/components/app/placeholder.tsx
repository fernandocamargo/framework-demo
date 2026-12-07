export default ({ className, i18n: { brand, loading, slow } }) => (
  <div className={className} aria-busy="true">
    <header>
      <h1>{brand}</h1>
    </header>
    <main aria-label={loading}>
      <output>
        <strong>{loading}</strong>
        {slow}
      </output>
    </main>
    <footer aria-hidden="true" />
  </div>
);
