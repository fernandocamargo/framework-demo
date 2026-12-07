export default ({ className, i18n: { waiting } }) => (
  <output className={className} aria-busy="true">
    {waiting}
  </output>
);
