import { MenuItem } from "react-aria-components";

import type { Command } from "framework/ui";

export default ({
  available,
  className,
  id,
  keys,
  label,
}: Command & { className?: string }) => (
  <MenuItem
    className={`${className} react-aria-MenuItem`}
    id={id}
    key={id}
    isDisabled={!available}
    textValue={label}
  >
    <span>{label}</span>
    <kbd>{keys}</kbd>
  </MenuItem>
);
