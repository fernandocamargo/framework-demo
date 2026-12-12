import { hasProperty, isString } from "effect/Predicate";

import { failures, report } from "./errors";
import { capture, ignore } from "./snapshot";

export const reject = ({ reason }: PromiseRejectionEvent) =>
  report(reason, { handled: false, surface: "promise" });

export const isError = (event: Event): event is ErrorEvent =>
  hasProperty(event, "error") &&
  hasProperty(event, "message") &&
  isString(event.message);

export const isImage = (
  target: EventTarget | null,
): target is HTMLImageElement =>
  hasProperty(target, "tagName") &&
  target.tagName === "IMG" &&
  hasProperty(target, "src") &&
  isString(target.src);

export const isScript = (
  target: EventTarget | null,
): target is HTMLScriptElement =>
  hasProperty(target, "tagName") &&
  target.tagName === "SCRIPT" &&
  hasProperty(target, "src") &&
  isString(target.src);

export const isLink = (target: EventTarget | null): target is HTMLLinkElement =>
  hasProperty(target, "tagName") &&
  target.tagName === "LINK" &&
  hasProperty(target, "href") &&
  isString(target.href);

export const MEDIA_TAGS = new Set(["AUDIO", "IFRAME", "SOURCE", "VIDEO"]);

export const isMedia = (
  target: EventTarget | null,
): target is
  | HTMLAudioElement
  | HTMLIFrameElement
  | HTMLSourceElement
  | HTMLVideoElement =>
  hasProperty(target, "tagName") &&
  isString(target.tagName) &&
  MEDIA_TAGS.has(target.tagName) &&
  hasProperty(target, "src") &&
  isString(target.src);

export const formatLocation = (event: ErrorEvent) =>
  event.filename
    ? `${event.filename}:${event.lineno}:${event.colno}`
    : undefined;

export const fail = (event: Event) => {
  if (isError(event)) {
    report(event.error ?? event.message, {
      handled: false,
      location: formatLocation(event),
      surface: "handler",
    });

    return;
  }

  const target = event.target;

  const address =
    isImage(target) || isScript(target) || isMedia(target)
      ? target.src
      : isLink(target)
        ? target.href
        : undefined;

  if (address && hasProperty(target, "tagName") && isString(target.tagName)) {
    const tag = target.tagName.toLowerCase();

    report(new Error(`Resource failed: ${address}`), {
      handled: false,
      location: `${tag}:${address}`,
      source: tag,
      surface: "resource",
    });
  }
};

export const connect = () => {
  if (
    typeof window === "undefined" ||
    typeof window.addEventListener !== "function"
  )
    return ignore;
  const controller = new AbortController();
  failures.addEventListener("failure", capture, {
    capture: true,
    signal: controller.signal,
  });
  window.addEventListener("error", fail, {
    capture: true,
    signal: controller.signal,
  });
  window.addEventListener("unhandledrejection", reject, {
    signal: controller.signal,
  });

  return controller.abort.bind(controller);
};
