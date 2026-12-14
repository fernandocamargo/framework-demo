import { Button } from "react-aria-components";

export default ({ className, disclosure: { isExpanded }, label }) => (
  <Button
    className={`${className} react-aria-Button`}
    aria-keyshortcuts="T"
    data-tour-open={isExpanded ? "true" : undefined}
    isPending={isExpanded}
    slot="trigger"
  >
    {label}
  </Button>
);
