import { Button, Heading } from "react-aria-components";

import Modal from "@/components/app/components/modal";

export default ({
  className,
  error: { message },
  i18n: {
    close,
    failed: { retry, title },
  },
  resetErrorBoundary,
}) => (
  <Modal
    className={className}
    label={title}
    pathname="/products"
    role="alertdialog"
  >
    <Button slot="close">{close}</Button>
    <header>
      <Heading slot="title">{title}</Heading>
    </header>
    <div itemType="https://schema.org/ReadAction" role="alert" itemScope>
      <link
        href="https://schema.org/FailedActionStatus"
        itemProp="actionStatus"
      />
      <p itemProp="error">{message}</p>
      <Button onPress={resetErrorBoundary}>{retry}</Button>
    </div>
  </Modal>
);
