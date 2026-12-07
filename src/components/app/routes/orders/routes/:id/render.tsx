import { Button, Heading } from "react-aria-components";

import Modal from "@/components/app/components/modal";

import Detail from "./components/detail";

export default ({
  acl: { allowed },
  className,
  i18n: { access, close, refused, signIn, title },
}) => (
  <Modal className={className} pathname="/orders">
    {allowed ? (
      <Detail />
    ) : (
      <>
        <header>
          <Heading slot="title">{title}</Heading>
          <Button aria-label={close} slot="close">
            <span aria-hidden="true">×</span>
            {close}
          </Button>
        </header>
        <section aria-label={access}>
          <h3>{access}</h3>
          <p>{refused}</p>
          <button popoverTarget="account" type="button">
            {signIn}
          </button>
        </section>
      </>
    )}
  </Modal>
);
