export default ({ className, i18n: { brand, loading } }) => (
  <div className={className} aria-busy="true">
    <header>
      <hgroup>
        <h1>{brand}</h1>
      </hgroup>
    </header>
    <main aria-label={loading} />
  </div>
);
