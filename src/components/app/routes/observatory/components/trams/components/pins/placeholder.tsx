export default ({ className, i18n: { waiting } }) => (
  <output className={className} aria-busy="true">
    <span data-loading-text="">{waiting}</span>
  </output>
);
