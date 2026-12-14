import { Button } from "react-aria-components";

import { recover } from "./helpers/recover";

export default ({
  className,
  i18n: { message, reset, title },
  onReset,
  resetErrorBoundary,
}) => (
  <section className={className} role="alert">
    <strong>{title}</strong>
    <p>{message}</p>
    <Button onPress={recover.bind(undefined, onReset, resetErrorBoundary)}>
      {reset}
    </Button>
  </section>
);
