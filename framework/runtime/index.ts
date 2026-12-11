/**
 * The framework's runtime, imported as `framework`. Its Vite
 * plugin is `framework/plugin/index.ts`; its TypeScript plugin, which types what it injects,
 * is `framework/typescript/`.
 *
 * An app declares the shape of what it injects by augmenting these interfaces:
 * `declare module 'framework' { interface Env { API_URL: string } }`.
 */

import { lazy } from "react";

export { whenIdle } from "./activity";

export { default as Commands } from "./commands";

export type { Command, CommandViewProps } from "./commands";

export { SOURCE_LOCALE } from "./constants";

export const css = String.raw;

export const load = () => import("./dialog");

export const DialogScope = lazy(load);

export { default as Disclosure } from "./disclosure";

export { callbacks, failures, report, toasts } from "./errors";

export type { Failure, Observers } from "./errors";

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

export { default as PopoverBody } from "./popover";

export { identify, queries } from "./queries";

export { session } from "./session";

export type { SliceActions, SlicePath } from "./session";

export { default as ShortcutScope } from "./shortcut-scope";

export type { Shortcut, Shortcuts } from "./shortcuts";

export { default as ToastOutlet } from "./toasts";

export type {
  Access,
  AclInjection,
  AsyncInjection,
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
} from "./types";
