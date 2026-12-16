import { Commands } from "framework/ui";

import { Panel } from "./helpers/list";

export default ({ className, i18n: { label } }) => (
  <Commands className={className} label={label} view={Panel} />
);
