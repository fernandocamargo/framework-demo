import { Button } from "react-aria-components";

export default ({ className, handlers: { select }, label, pressed }) => (
  <li className={className}>
    <Button aria-pressed={pressed} onPress={select}>
      {label}
    </Button>
  </li>
);
