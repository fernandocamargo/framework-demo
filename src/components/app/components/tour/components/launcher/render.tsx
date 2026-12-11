export default ({ className, disclosure: { isExpanded, toggle }, label }) => (
  <button
    className={`${className} react-aria-Button`}
    aria-disabled={isExpanded ? "true" : undefined}
    aria-expanded={isExpanded}
    aria-keyshortcuts="T"
    data-pending={isExpanded ? "true" : undefined}
    onClick={isExpanded ? undefined : toggle}
    type="button"
  >
    {label}
  </button>
);
