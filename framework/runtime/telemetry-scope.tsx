import { Predicate } from "effect";
import {
  cloneElement,
  createContext,
  isValidElement,
  useContext,
  useState,
  useSyncExternalStore,
} from "react";
import type { ReactElement, Ref } from "react";

import {
  createTelemetryRelay,
  getTelemetryHistory,
  registerTelemetryElement,
  registerTelemetryListener,
  rootTelemetryTarget,
  setRelayDescriptor,
  subscribeTelemetryHistory,
  unregisterTelemetryElement,
} from "./telemetry-bus";
import type {
  TelemetryCleanup,
  TelemetryDescribeFn,
  TelemetryElementRefProps,
  TelemetryFilter,
  TelemetryHandler,
  TelemetryScopeProps,
} from "./types";

export const TelemetryContext = createContext<EventTarget>(rootTelemetryTarget);

export const ignoreTelemetry = () => undefined;

export const readDescriptorFor = <Input,>(
  describe: TelemetryDescribeFn<Input>,
  input: Input,
) => describe(input);

export const releaseElementRef = (
  element: Element,
  cleanup: TelemetryCleanup,
  originalRef: Ref<Element> | undefined,
) => {
  unregisterTelemetryElement(element);

  if (Predicate.isFunction(cleanup)) cleanup();
  else if (Predicate.isFunction(originalRef)) originalRef(null);
  else if (originalRef) originalRef.current = null;
};

export const bindTelemetryElement = (
  target: EventTarget,
  originalRef: Ref<Element> | undefined,
  element: Element | null,
) => {
  if (!element) return;

  registerTelemetryElement(element, target);

  const cleanup: TelemetryCleanup = Predicate.isFunction(originalRef)
    ? originalRef(element)
    : undefined;

  if (originalRef && !Predicate.isFunction(originalRef))
    originalRef.current = element;

  return releaseElementRef.bind(undefined, element, cleanup, originalRef);
};

export const isHostElementChild = (
  children: unknown,
): children is ReactElement<TelemetryElementRefProps> =>
  isValidElement<TelemetryElementRefProps>(children) &&
  Predicate.isString(children.type);

export const TelemetryScope = <Input,>({
  children,
  describe,
  folder,
  input,
}: TelemetryScopeProps<Input>) => {
  const parent = useContext(TelemetryContext);

  const [relay] = useState(
    createTelemetryRelay.bind(undefined, folder, parent, undefined, false),
  );

  setRelayDescriptor(
    relay.target,
    (readDescriptorFor<Input>).bind(undefined, describe, input),
  );
  useSyncExternalStore(relay.subscribe, ignoreTelemetry, ignoreTelemetry);

  const hostChild = isHostElementChild(children) ? children : undefined;
  const originalRef: Ref<Element> | undefined = hostChild?.props.ref;
  const ref = bindTelemetryElement.bind(undefined, relay.target, originalRef);

  return (
    <TelemetryContext.Provider value={relay.target}>
      {hostChild ? cloneElement(hostChild, { ref }) : children}
    </TelemetryContext.Provider>
  );
};

export const subscribeTelemetryListener = (
  folder: string,
  handler: TelemetryHandler,
  filter: TelemetryFilter | undefined,
  _notify: () => void,
) => registerTelemetryListener(folder, handler, filter);

export const useTelemetryListener = (
  folder: string,
  handler: TelemetryHandler,
  filter?: TelemetryFilter,
) => {
  useSyncExternalStore(
    subscribeTelemetryListener.bind(undefined, folder, handler, filter),
    ignoreTelemetry,
    ignoreTelemetry,
  );
};

export const useTelemetryTarget = () => useContext(TelemetryContext);

export const useTelemetryHistory = () =>
  useSyncExternalStore(
    subscribeTelemetryHistory,
    getTelemetryHistory,
    getTelemetryHistory,
  );
