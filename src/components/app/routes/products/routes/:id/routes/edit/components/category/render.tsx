import { FieldError } from "framework";

export default ({ choose, className, field, label, options, problem }) => (
  <>
    <label className={className}>
      {label}
      <select field={field} required>
        <option value="">{choose}</option>
        {options}
      </select>
    </label>
    <FieldError field={field}>{problem}</FieldError>
  </>
);
