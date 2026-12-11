import { lazy } from "react";

import { Disclosure } from "framework/ui";

import { render } from "./helpers/content";
import load from "./helpers/panel";

export const Panel = lazy(load);

export default ({
  className,
  handlers: { start },
  i18n: {
    keys: { start: shortcut },
    loading,
    open: label,
  },
}) => (
  <Disclosure className={className} onExpandedChange={start}>
    {render.bind(undefined, { label, loading, shortcut }, Panel)}
  </Disclosure>
);
