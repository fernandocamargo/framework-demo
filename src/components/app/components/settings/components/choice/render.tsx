export default ({
  className,
  handlers: { select },
  i18n: { dark, light },
  kind,
  label,
  pressed,
}) => (
  <li className={className}>
    <button
      aria-pressed={pressed}
      className="react-aria-Button"
      onClick={select}
      type="button"
    >
      {kind === "mode" ? (label === "dark" ? dark : light) : label}
    </button>
  </li>
);
