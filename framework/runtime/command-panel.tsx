import {
  useFormatForDisplay,
  useHotkeyRegistrations,
  useHotkeyScopesState,
} from "@tanstack/react-hotkeys";
import { Modal, ModalOverlay } from "react-aria-components";
import { UNSAFE_PortalProvider as PortalProvider } from "react-aria/PortalProvider";

import { belongs, describe } from "./command-bindings";
import type {
  CommandViewProps,
  Origin,
  CommandProps as Props,
} from "./types.ts";

export const Show = ({
  className,
  getContainer,
  onClose,
  onOpenChange,
  onSelect,
  origin,
  searchable,
  title,
  view: View,
}: Pick<Props, "className" | "getContainer" | "view"> &
  Omit<CommandViewProps, "commands"> & {
    onOpenChange: (isOpen: boolean) => void;
    origin: Origin;
  }) => {
  const registrations = useHotkeyRegistrations();
  const scopes = useHotkeyScopesState();
  const format = useFormatForDisplay();

  const commands = registrations
    .filter(belongs.bind(undefined, origin))
    .map(describe.bind(undefined, origin, scopes, format));

  return (
    <PortalProvider getContainer={getContainer}>
      <ModalOverlay
        className={`${className} react-aria-ModalOverlay`}
        onOpenChange={onOpenChange}
        isDismissable
        isOpen
      >
        <Modal>
          <View
            commands={commands}
            onClose={onClose}
            onSelect={onSelect}
            searchable={searchable}
            title={title}
          />
        </Modal>
      </ModalOverlay>
    </PortalProvider>
  );
};

export default Show;
