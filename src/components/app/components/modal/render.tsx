import { Dialog, Modal, ModalOverlay } from "react-aria-components";
import { UNSAFE_PortalProvider as PortalProvider } from "react-aria/PortalProvider";

import { find } from "@/helpers/portal";
import { ShortcutScope } from "framework/ui";

export default ({
  children,
  className,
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
      <ModalOverlay
        className={className}
        onOpenChange={close}
        isDismissable
        isOpen
      >
        <Modal>
          <Dialog role={role} aria-label={label} aria-labelledby={labelledBy}>
            {typeof children === "function" ? children(intent) : children}
          </Dialog>
        </Modal>
      </ModalOverlay>
    </PortalProvider>
  </ShortcutScope>
);
