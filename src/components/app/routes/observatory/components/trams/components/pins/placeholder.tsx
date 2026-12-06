export default ({ i18n: { waiting } }) => (
  <p aria-busy="true" className="status">
    {waiting}
  </p>
);
