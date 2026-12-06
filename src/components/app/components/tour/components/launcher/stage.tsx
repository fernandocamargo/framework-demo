import type { PropsWithChildren } from "react";
import { Disclosure, DisclosurePanel } from "react-aria-components";

export const render = ({ children }: PropsWithChildren) => (
  <Disclosure>
    {children}
    <DisclosurePanel>{null}</DisclosurePanel>
  </Disclosure>
);

export default render;
