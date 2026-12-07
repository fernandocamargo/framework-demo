import { Button, Heading } from "react-aria-components";

export default ({ i18n: { close, loading } }) => (
  <>
    <header>
      <Heading slot="title">{loading}</Heading>
      <Button aria-label={close} slot="close">
        <span aria-hidden="true">×</span>
        {close}
      </Button>
    </header>
    <output aria-busy="true">{loading}</output>
  </>
);
