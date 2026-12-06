import type { PropsWithChildren } from "react";

export const render = ({ children }: PropsWithChildren) => (
  <article itemType="https://schema.org/Order" itemScope>
    <ol>{children}</ol>
  </article>
);

export default render;
