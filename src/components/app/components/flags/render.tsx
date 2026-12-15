import { lazy } from "react";

import { find } from "@/helpers/portal";
import { Commands } from "framework/ui";

import { load } from "./helpers/list";

export const Panel = lazy(load);

export default ({ className, i18n: { label } }) => (
  <Commands
    className={className}
    label={label}
    getContainer={find}
    view={Panel}
  />
);
