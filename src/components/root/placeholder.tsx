export default ({ className }) => (
  <div
    className={className}
    aria-busy="true"
    aria-label="Loading"
    role="status"
  />
);
