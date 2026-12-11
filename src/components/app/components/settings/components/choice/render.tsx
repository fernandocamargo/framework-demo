export default ({ className, handlers: { select }, label, pressed }) => (
  <li className={className}>
    <button
      aria-pressed={pressed}
      className="react-aria-Button"
      onClick={select}
      type="button"
    >
      {label}
    </button>
  </li>
);
