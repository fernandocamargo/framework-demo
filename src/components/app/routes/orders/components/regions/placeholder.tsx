export default ({ className, i18n: { loading } }) => (
  <figure className={className} aria-busy="true">
    <figcaption>{loading}</figcaption>
    <ol aria-hidden="true" />
  </figure>
);
