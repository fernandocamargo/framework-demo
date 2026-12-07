export default ({ choose, className, label }) => (
  <label className={className} aria-busy="true">
    {label}
    <select aria-label={label} disabled>
      <option value="">{choose}</option>
    </select>
    <output aria-label={label} />
  </label>
);
