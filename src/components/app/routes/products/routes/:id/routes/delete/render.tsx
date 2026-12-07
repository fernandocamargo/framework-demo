import { Button, Heading } from "react-aria-components";

import Session from "@/components/app/components/session";
import { TITLE } from "@/components/app/routes/products/routes/:id/constants";

export default ({
  acl: { allowed },
  className,
  flags: { deletions },
  guest,
  handlers: { cancel, confirm },
  i18n: {
    cancel: cancelLabel,
    close,
    confirm: { remove, retry },
    failed: failure,
    loading: loadingLabel,
    paused,
    refused,
    signIn,
    text,
    title: { named, unnamed },
  },
  state: {
    context: { error, needsSignIn, title },
    failed,
    loading,
    removing,
    unavailable,
  },
}) => (
  <section className={className} aria-busy={loading || removing}>
    <header>
      <Heading id={TITLE} slot="title">
        {title ? named({ title }) : unnamed}
      </Heading>
      <Button aria-label={close} isDisabled={removing} onPress={cancel}>
        <span aria-hidden="true">×</span>
        {close}
      </Button>
    </header>
    <p>{text}</p>
    {loading && <output>{loadingLabel}</output>}
    {!allowed && <p role="note">{deletions ? refused : paused}</p>}
    {(failed || unavailable) && (
      <div itemType="https://schema.org/DeleteAction" role="alert" itemScope>
        <link
          href="https://schema.org/FailedActionStatus"
          itemProp="actionStatus"
        />
        <p itemProp="error">{failure({ message: error })}</p>
      </div>
    )}
    {guest && needsSignIn && (
      <section>
        <p role="note">{signIn}</p>
        <Session />
      </section>
    )}
    <footer>
      <Button isDisabled={removing} onPress={cancel}>
        {cancelLabel}
      </Button>
      <Button
        isDisabled={loading || !allowed}
        isPending={removing}
        onPress={confirm}
      >
        <span itemType="https://schema.org/DeleteAction" itemScope>
          <span itemProp="name">{failed || unavailable ? retry : remove}</span>
        </span>
      </Button>
    </footer>
  </section>
);
