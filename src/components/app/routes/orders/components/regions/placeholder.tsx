export default ({ i18n: { loading }, Render }) => (
  <section aria-busy="true" aria-label={loading}>
    <Render />
  </section>
);
