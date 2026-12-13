/**
 * The framework's runtime, imported as `framework`. Its Vite
 * plugin is `framework/plugin/index.ts`; its TypeScript plugin, which types what it injects,
 * is `framework/typescript/`.
 *
 * An app declares the shape of what it injects by augmenting these interfaces:
 * `declare module 'framework' { interface Env { API_URL: string } }`.
 */

export { wait as whenIdle } from "./activity-hook";

export { SOURCE_LOCALE } from "./constants";

export const css = String.raw;

export { callbacks, describeError, failures, report, toasts } from "./errors";

export type {
  ErrorSummary,
  Failure,
  FailureDetail,
  FailureHandler,
  FailureInjection,
  Observers,
} from "./errors";

export { FieldError } from "./field-error";

export type {
  Control,
  Field,
  Fields,
  Form,
  FormFromSchema,
  FormOptions,
  FormSubmit,
  FormTriggerEvent,
} from "./forms";

export type { I18n, Intl, Message } from "./i18n-types";

export { identify, queries } from "./queries";

export { prepareRoute } from "./route";

export type { Shortcut, Shortcuts } from "./shortcuts";

export { transition } from "./transition";

export type {
  Access,
  AclInjection,
  AsyncInjection,
  BoundEvents,
  ChartedProps,
  Client,
  ClientInjection,
  ClientMarkers,
  Clients,
  Entity,
  Env,
  Environment,
  ErrorProps,
  EventNames,
  FlagValue,
  FlagValues,
  FlatSession,
  FolderProps,
  HandlerArgs,
  HandlerProps,
  Injection,
  Language,
  Mocks,
  OwnData,
  PlaceholderProps,
  PreparedProps,
  ReadInjection,
  Received,
  RenderProps,
  RouteProps,
  SentEvent,
  ServiceNode,
  ServiceTree,
  Session,
  SliceActions,
  SlicePath,
  StateArgs,
  StateContext,
  StateDone,
  StateError,
  StateEvent,
  StateInjection,
  StateProps,
  StateStart,
  WriteEntry,
  WriteReadEntry,
  ZeroPayloadEventNames,
} from "./types";
