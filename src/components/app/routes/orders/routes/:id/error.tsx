import { Button, Heading } from "react-aria-components";

import Modal from "@/components/app/components/modal";

export default ({
  className,
  error: { message },
  i18n: {
    close: closeLabel,
    failed: { retry, title },
  },
  resetErrorBoundary,
}) => (
  <Modal
    className={className}
    label={title}
    pathname="/orders"
    role="alertdialog"
  >
    <Heading slot="title">{title}</Heading>
    <p>{message}</p>
    <footer>
      <Button slot="close">{closeLabel}</Button>
      <Button onPress={resetErrorBoundary}>{retry}</Button>
    </footer>
  </Modal>
);
