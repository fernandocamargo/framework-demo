import { UNSTABLE_ToastRegion as ToastRegion } from "react-aria-components";
import { UNSAFE_PortalProvider as PortalProvider } from "react-aria/PortalProvider";

import { find } from "@/helpers/portal";
import { toasts } from "framework";

import { render } from "./helpers/notifications";

export default ({ className, i18n: { title } }) => (
  <PortalProvider getContainer={find}>
    <ToastRegion className={className} aria-label={title} queue={toasts}>
      {render}
    </ToastRegion>
  </PortalProvider>
);
