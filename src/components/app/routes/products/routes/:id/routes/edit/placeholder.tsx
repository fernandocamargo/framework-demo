import { Heading } from "react-aria-components";

import { TITLE } from "@/components/app/routes/products/routes/:id/constants";

export default ({ i18n: { loading } }) => (
  <section aria-busy="true">
    <Heading id={TITLE} slot="title">
      {loading}
    </Heading>
  </section>
);
