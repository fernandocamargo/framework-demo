import { Button, Heading } from "react-aria-components";

export default ({ i18n: { close, loading } }) => (
  <>
    <header>
      <Heading slot="title">{loading}</Heading>
      <Button slot="close">{close}</Button>
    </header>
    <output aria-busy="true">{loading}</output>
  </>
);
