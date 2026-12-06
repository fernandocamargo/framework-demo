import type { PropsWithChildren } from "react";
import { IntlProvider } from "react-intl";

export const render = ({ children }: PropsWithChildren) => (
  <IntlProvider locale="en-US">
    <table>
      <tbody>{children}</tbody>
    </table>
  </IntlProvider>
);

export default render;
