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
    <header>
      <Heading slot="title">{title}</Heading>
      <Button aria-label={closeLabel} slot="close">
        <span aria-hidden="true">×</span>
        {closeLabel}
      </Button>
    </header>
    <p>{message}</p>
    <footer>
      <Button onPress={resetErrorBoundary}>{retry}</Button>
    </footer>
  </Modal>
);
