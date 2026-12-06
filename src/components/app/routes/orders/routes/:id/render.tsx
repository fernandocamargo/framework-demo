import { Button, Heading } from "react-aria-components";

import Modal from "@/components/app/components/modal";

import Detail from "./components/detail";

export default ({
  acl: { allowed },
  className,
  i18n: { close, refused, title },
}) => (
  <Modal className={className} pathname="/orders">
    {allowed ? (
      <Detail />
    ) : (
      <>
        <header>
          <Heading slot="title">{title}</Heading>
          <Button slot="close">{close}</Button>
        </header>
        <p>{refused}</p>
      </>
    )}
  </Modal>
);
