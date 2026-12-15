import { lazy } from "react";
import { Disclosure } from "react-aria-components";

import { render } from "./helpers/content";
import { count } from "./helpers/faults";
import { load } from "./helpers/panel";

export const Panel = lazy(load);

export default ({
  className,
  i18n: { loading, title, toggle },
  session: {
    lab: { settings },
  },
}) => {
  const faults = count(settings);

  return (
    <Disclosure className={className}>
      {render.bind(
        undefined,
        { className, faults, label: toggle({ faults }), loading, title },
        Panel,
      )}
    </Disclosure>
  );
};
