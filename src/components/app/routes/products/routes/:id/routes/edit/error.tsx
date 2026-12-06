import { Button, Heading } from "react-aria-components";

import { TITLE } from "@/components/app/routes/products/routes/:id/constants";

export default ({
  error: { message },
  i18n: {
    close,
    unavailable: { retry, title },
  },
  resetErrorBoundary,
}) => (
  <section>
    <Heading id={TITLE} slot="title">
      {title}
    </Heading>
    <p role="alert">{message}</p>
    <Button onPress={resetErrorBoundary}>{retry}</Button>
    <Button slot="close">{close}</Button>
  </section>
);
