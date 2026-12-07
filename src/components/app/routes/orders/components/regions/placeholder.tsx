export default ({ className, i18n: { caption } }) => (
  <figure className={className} aria-busy="true">
    <figcaption>{caption}</figcaption>
    <div aria-hidden="true" />
  </figure>
);
