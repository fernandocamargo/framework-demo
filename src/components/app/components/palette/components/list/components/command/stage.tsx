import type { PropsWithChildren } from "react";
import { Menu } from "react-aria-components";

// A command is an item of React Aria's menu, so it renders only inside one.
export const render = ({ children }: PropsWithChildren) => (
  <Menu aria-label="Commands">{children}</Menu>
);

export default render;
