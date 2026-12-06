import { dismiss } from "./helpers/navigation";

export const close = ({
  navigate,
  onDismiss,
  parameters,
  pathname,
  state: {
    context: { intent },
  },
}) =>
  dismiss.bind(undefined, navigate, pathname, parameters, onDismiss, intent);
