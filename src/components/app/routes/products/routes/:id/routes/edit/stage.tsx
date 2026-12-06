import type { PropsWithChildren, ReactNode } from "react";
import { UNSAFE_RouteContext as RouteContext } from "react-router";

import Modal from "@/components/app/components/modal";
import { TITLE } from "@/components/app/routes/products/routes/:id/constants";
import { provide } from "@/components/app/routes/products/routes/:id/helpers/outlet";

export const connect = (children: ReactNode, intent: EventTarget) => (
  <RouteContext.Consumer>
    {provide.bind(undefined, children, intent)}
  </RouteContext.Consumer>
);

export const render = ({ children }: PropsWithChildren) => (
  <Modal labelledBy={TITLE} pathname="/products">
    {connect.bind(undefined, children)}
  </Modal>
);

export default render;
