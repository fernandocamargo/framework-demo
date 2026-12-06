import type { PropsWithChildren } from "react";

export const render = ({ children }: PropsWithChildren) => (
  <form>{children}</form>
);

export default render;
