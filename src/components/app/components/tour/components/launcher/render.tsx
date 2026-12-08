import { Button } from "react-aria-components";

export default ({ className, disclosure: { isExpanded }, label }) => (
  <Button
    className={`${className} react-aria-Button`}
    aria-keyshortcuts="T"
    isPending={isExpanded}
    slot="trigger"
  >
    {label}
  </Button>
);
