import { Button } from "react-aria-components";

export default ({ className, disclosure: { isExpanded }, label }) => (
  <Button
    className={`${className} react-aria-Button`}
    aria-expanded={isExpanded}
    aria-keyshortcuts="T"
    data-tour-open={isExpanded ? "true" : undefined}
    slot="trigger"
  >
    {label}
  </Button>
);
