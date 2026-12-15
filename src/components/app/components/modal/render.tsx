import { Dialog, Modal, ModalOverlay } from "react-aria-components";
import { UNSAFE_PortalProvider as PortalProvider } from "react-aria/PortalProvider";

import { find } from "@/helpers/portal";
import { ShortcutScope, TelemetryAnchor } from "framework/ui";

export default ({
  children,
  className,
  fillOnMobile,
  handlers: { close },
  label,
  labelledBy,
  role = "dialog",
  state: {
    context: { intent },
  },
}) => (
  <ShortcutScope>
    <PortalProvider getContainer={find}>
      <TelemetryAnchor>
        <ModalOverlay
          className={className}
          onOpenChange={close}
          isDismissable
          isOpen
        >
          <Modal data-fill-on-mobile={fillOnMobile ? "" : undefined}>
            <Dialog role={role} aria-label={label} aria-labelledby={labelledBy}>
              {typeof children === "function" ? children(intent) : children}
            </Dialog>
          </Modal>
        </ModalOverlay>
      </TelemetryAnchor>
    </PortalProvider>
  </ShortcutScope>
);
