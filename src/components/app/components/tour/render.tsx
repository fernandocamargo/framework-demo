import { Disclosure } from "react-aria-components";

import { Panel, render } from "./helpers/content";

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
