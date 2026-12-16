export const isOverlayOpen = () =>
  Boolean(
    document.querySelector(
      '[role="dialog"], [role="alertdialog"], :popover-open',
    ),
  );

export const isElement = (target: EventTarget | null): target is Element =>
  Boolean(
    target && "closest" in target && typeof target.closest === "function",
  );

export const isInsideOverlay = (target: EventTarget | null) =>
  isElement(target) &&
  Boolean(target.closest('[role="dialog"], [role="alertdialog"], [popover]'));

export const capture = (state: { blocked: boolean }, event: KeyboardEvent) => {
  if (event.key !== "Escape") return;

  state.blocked = isOverlayOpen() || isInsideOverlay(event.target);
};

export const handle = (
  state: { blocked: boolean },
  leave: () => void,
  event: KeyboardEvent,
) => {
  if (event.key !== "Escape") return;

  const { blocked } = state;
  state.blocked = false;

  if (blocked || event.defaultPrevented || event.repeat || isOverlayOpen())
    return;

  leave();
};

export const detach = (
  onCapture: (event: KeyboardEvent) => void,
  onBubble: (event: KeyboardEvent) => void,
) => {
  document.removeEventListener("keydown", onCapture, true);
  document.removeEventListener("keydown", onBubble);
};

export const watchEscape = (leave: () => void, element: HTMLElement | null) => {
  if (!element || typeof document === "undefined") return;

  const state = { blocked: false };
  const onCapture = capture.bind(undefined, state);
  const onBubble = handle.bind(undefined, state, leave);

  document.addEventListener("keydown", onCapture, true);
  document.addEventListener("keydown", onBubble);

  return detach.bind(undefined, onCapture, onBubble);
};
