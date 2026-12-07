import { Button, Heading } from "react-aria-components";
import { Link } from "react-router";

import Modal from "@/components/app/components/modal";
import { HttpError } from "@/helpers/http";

export default ({
  className,
  error,
  i18n: {
    close,
    failed: { message, retry, title },
    missing: { back, message: missingMessage, title: missingTitle },
  },
  resetErrorBoundary,
  routes: {
    location: { search },
  },
}) => {
  const missing = error instanceof HttpError && error.status === 404;
  const heading = missing ? missingTitle : title;

  return (
    <Modal
      className={className}
      label={heading}
      pathname="/products"
      role="alertdialog"
    >
      <header>
        <Heading slot="title">{heading}</Heading>
        <Button aria-label={close} slot="close">
          <span aria-hidden="true">×</span>
          {close}
        </Button>
      </header>
      <div itemType="https://schema.org/ReadAction" role="alert" itemScope>
        <link
          href="https://schema.org/FailedActionStatus"
          itemProp="actionStatus"
        />
        <p itemProp="error">{missing ? missingMessage : message}</p>
        {missing ? (
          <Link to={{ pathname: "/products", search }} viewTransition>
            {back}
          </Link>
        ) : (
          <Button onPress={resetErrorBoundary}>{retry}</Button>
        )}
      </div>
    </Modal>
  );
};
