import { Button, Heading } from "react-aria-components";

export default ({ className, i18n: { close, kind, loading } }) => (
  <article className={className} aria-busy="true">
    <header>
      <Heading slot="title">{kind}</Heading>
      <Button aria-label={close} slot="close">
        <span aria-hidden="true">×</span>
        {close}
      </Button>
    </header>
    <output>{loading}</output>
    <ol aria-hidden="true">
      <li />
      <li />
      <li />
    </ol>
  </article>
);
