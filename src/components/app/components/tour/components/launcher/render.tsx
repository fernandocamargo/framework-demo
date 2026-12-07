import { Button } from "react-aria-components";

import { warm } from "@/components/app/components/tour/helpers/panel";

export default ({ className, disclosure: { isExpanded }, label }) => (
  <Button
    className={`${className} react-aria-Button`}
    aria-keyshortcuts="T"
    isPending={isExpanded}
    onFocus={warm}
    onHoverStart={warm}
    slot="trigger"
  >
    {label}
  </Button>
);
