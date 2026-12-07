import type { ComponentProps, PropsWithChildren } from "react";
import { DialogContext, ModalContext } from "react-aria-components";
import { FocusScope } from "react-aria/FocusScope";

// Keep deferred container focus from replacing the last focused control.
export const render = ({ children, ...props }: ComponentProps<"section">) => (
  <section {...props}>
    <FocusScope contain>{children}</FocusScope>
  </section>
);

export const DIALOG = { render };

// The outer focus scope must contain focus before the dialog's initial focus.
export const MODAL = { UNSTABLE_deferUntilEntered: true };

export const Provide = ({ children }: PropsWithChildren) => (
  <ModalContext value={MODAL}>
    <DialogContext value={DIALOG}>{children}</DialogContext>
  </ModalContext>
);

export default Provide;
