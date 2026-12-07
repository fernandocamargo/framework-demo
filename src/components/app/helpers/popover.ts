import type { MouseEvent } from "react";

export const isElement = (target: EventTarget): target is Element =>
  "closest" in target;

// Release the native top layer before a tool opens its existing portal.
export const dismiss = ({ currentTarget, target }: MouseEvent<HTMLElement>) => {
  if (!isElement(target)) return;

  const button = target.closest("button");

  if (
    button &&
    !button.hasAttribute("popovertarget") &&
    !button.hasAttribute("aria-expanded") &&
    !button.classList.contains("react-aria-Button") &&
    button.closest("[popover]") === currentTarget &&
    currentTarget.matches(":popover-open")
  )
    currentTarget.hidePopover();
};
