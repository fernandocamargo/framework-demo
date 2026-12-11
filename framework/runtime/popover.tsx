import { Predicate } from "effect";
import type { Dispatch, ReactNode, SetStateAction } from "react";
import { Suspense, useState, useSyncExternalStore } from "react";

import { useInterim } from "./interim.ts";

export const ignore = () => undefined;

export const readFalse = () => false;

export const readValue = (opened: boolean) => opened;

export const isElement = (target: EventTarget | null): target is Element =>
  Predicate.hasProperty(target, "closest") &&
  Predicate.isFunction(target.closest);

export const handleClick = (
  popoverId: string,
  setOpened: Dispatch<SetStateAction<boolean>>,
  event: Event,
) => {
  if (!isElement(event.target)) return;

  const trigger = event.target.closest("[popovertarget]");

  if (trigger?.getAttribute("popovertarget") === popoverId) setOpened(true);
};

export const handleToggle = (
  setOpened: Dispatch<SetStateAction<boolean>>,
  event: Event,
) => {
  if ("newState" in event && event.newState === "open") setOpened(true);
};

export const detach = (
  onClick: EventListener,
  popover: HTMLElement | null,
  onToggle: EventListener,
) => {
  document.removeEventListener("click", onClick, true);
  popover?.removeEventListener("beforetoggle", onToggle);
};

export const isPopoverOpen = (popover: HTMLElement | null) => {
  if (!popover) return false;

  try {
    return popover.matches(":popover-open");
  } catch {
    return false;
  }
};

export const listen = (
  popoverId: string,
  setOpened: Dispatch<SetStateAction<boolean>>,
) => {
  if (typeof document === "undefined") return ignore;

  const popover = document.getElementById(popoverId);

  if (isPopoverOpen(popover)) {
    setOpened(true);

    return ignore;
  }

  const onClick = handleClick.bind(undefined, popoverId, setOpened);
  const onToggle = handleToggle.bind(undefined, setOpened);

  document.addEventListener("click", onClick, true);
  popover?.addEventListener("beforetoggle", onToggle);

  return detach.bind(undefined, onClick, popover, onToggle);
};

export const noopSubscribe = () => ignore;

/** Mounts popover body content lazily on first open (or immediately when inline or interim). */
export const PopoverBody = ({
  children,
  fallback = null,
  popoverId,
}: {
  children: ReactNode;
  fallback?: ReactNode;
  popoverId?: string;
}): ReactNode => {
  const interim = useInterim();
  const [opened, setOpened] = useState(false);
  const active = opened || !popoverId || interim;

  useSyncExternalStore(
    active ? noopSubscribe : listen.bind(undefined, popoverId, setOpened),
    readValue.bind(undefined, active),
    readFalse,
  );

  return active ? <Suspense fallback={fallback}>{children}</Suspense> : null;
};

export default PopoverBody;
