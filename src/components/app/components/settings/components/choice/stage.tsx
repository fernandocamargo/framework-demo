import type { PropsWithChildren } from "react";

export const render = ({ children }: PropsWithChildren) => (
  <menu>{children}</menu>
);

export default render;
