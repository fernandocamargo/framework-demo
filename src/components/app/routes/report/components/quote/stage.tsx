import type { PropsWithChildren } from "react";

export const render = ({ children }: PropsWithChildren) => (
  <table>
    <tbody>{children}</tbody>
  </table>
);

export default render;
