import Modal from "@/components/app/components/modal";
import { TITLE } from "@/components/app/routes/products/constants";
import { DialogScope } from "framework/ui";

import { render } from "./helpers/outlet";

export default ({ className }) => (
  <DialogScope>
    <Modal
      className={className}
      labelledBy={TITLE}
      pathname="/products"
      fillOnMobile
    >
      {render}
    </Modal>
  </DialogScope>
);
