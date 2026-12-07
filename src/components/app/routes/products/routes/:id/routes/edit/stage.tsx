import type { PropsWithChildren } from "react";

import Modal from "@/components/app/components/modal";
import { TITLE } from "@/components/app/routes/products/routes/:id/constants";
import { connect } from "@/components/app/routes/products/routes/:id/helpers/outlet";

export const render = ({ children }: PropsWithChildren) => (
  <Modal labelledBy={TITLE} pathname="/products">
    {connect.bind(undefined, children)}
  </Modal>
);

export default render;
