export default ({ className, i18n: { busy } }) => (
  <output className={className} aria-busy="true">
    {busy}
  </output>
);
