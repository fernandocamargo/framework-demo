import { FieldError } from "framework";

export default ({ choose, className, field, label, options, problem }) => (
  <>
    <label className={className}>
      {label}
      <select field={field} aria-describedby="product-category-error" required>
        <option value="">{choose}</option>
        {options}
      </select>
    </label>
    <FieldError field={field} id="product-category-error">
      {problem}
    </FieldError>
  </>
);
