import Modal from "@/components/app/components/modal";
import { TITLE } from "@/components/app/routes/products/routes/:id/constants";

import { render } from "./helpers/outlet";

export default ({ className }) => (
  <Modal className={className} labelledBy={TITLE} pathname="/products">
    {render}
  </Modal>
);
