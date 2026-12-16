import { Commands } from "framework/ui";

import { List } from "./helpers/list";

export default ({ className, i18n: { label } }) => (
  <Commands
    className={className}
    label={label}
    hotkey="Mod+K"
    view={List}
    searchable
  />
);
