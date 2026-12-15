export default ({ choose, className, label }) => (
  <label className={className} aria-busy="true">
    <span data-interim-static="">{label}</span>
    <select aria-hidden="true" tabIndex={-1} disabled>
      <option value="">{choose}</option>
    </select>
  </label>
);
