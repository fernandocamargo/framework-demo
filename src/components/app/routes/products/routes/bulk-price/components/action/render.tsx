import { Button } from "react-aria-components";

export default ({
  className,
  enabled,
  handlers: { activate },
  label,
  submit = false,
}) => (
  <Button
    className={`${className} react-aria-Button`}
    isDisabled={!enabled}
    onPress={submit ? undefined : activate}
    type={submit ? "submit" : "button"}
  >
    {label}
  </Button>
);
