import { UNSTABLE_ToastQueue } from "react-aria-components";
import type { FallbackProps } from "react-error-boundary";
import { isRouteErrorResponse } from "react-router";

import type {
  Details,
  ErrorSummary,
  Failure,
  Failures,
  Info,
  Part,
} from "./types.ts";

export type {
  Details,
  ErrorSummary,
  Failure,
  Failures,
  Info,
  Observers,
  Part,
  Surface,
} from "./types.ts";

/** A thrown value as an Error, whatever was thrown. */
export const toError = (thrown: FallbackProps["error"]) =>
  thrown instanceof Error
    ? thrown
    : new Error(
        isRouteErrorResponse(thrown)
          ? `${thrown.status} ${thrown.statusText || "Route failed"}`
          : String(thrown).replace(
              /^\[object Object\]$/,
              "An object was thrown",
            ),
        { cause: thrown },
      );

export const isObject = (value: unknown): value is object =>
  typeof value === "object" && value !== null;

export const isText = (value: unknown): value is string =>
  typeof value === "string";

/**
 * The key under which the framework notes, on the error itself and out of sight, which part it came
 * from: the error stays the same object, so a consumer's own error types still hold.
 */
export const PART = Symbol.for("framework.part");

/** The originating read folder, even when an ancestor handles its failure. */
export const FOLDER = Symbol.for("framework.folder");

/** The exact operation, handler, state, or asset site inside a folder. */
export const SOURCE = Symbol.for("framework.source");

export const ORIGIN = Symbol.for("framework.origin");

export const mark = (
  part: Part,
  error: FallbackProps["error"],
  folder?: string,
  source?: string,
) => {
  if (error instanceof Error && Object.isExtensible(error)) {
    Object.defineProperty(error, PART, { configurable: true, value: part });

    if (folder)
      Object.defineProperty(error, FOLDER, {
        configurable: true,
        value: folder,
      });

    if (source && !(SOURCE in error))
      Object.defineProperty(error, SOURCE, {
        configurable: true,
        value: source,
      });
  }

  return error;
};

/** Notes which part an error came from, and rejects with that same error. */
export function markFailure(part: Part, error: FallbackProps["error"]): never {
  throw mark(part, error);
}

/** Which part an error came from, when the framework saw it fail; none for an error thrown while rendering. */
export function partOf(error: FallbackProps["error"]) {
  return error instanceof Error &&
    PART in error &&
    (error[PART] === "read" || error[PART] === "write")
    ? error[PART]
    : undefined;
}

export class Dispatch extends EventTarget {
  declare addEventListener: Failures["addEventListener"];
  declare removeEventListener: Failures["removeEventListener"];
}

export const failures = new Dispatch();

export const toasts = new UNSTABLE_ToastQueue<Error>({ maxVisibleToasts: 3 });

export const REPORTED = Symbol.for("framework.reported");

export const FROZEN_LIMIT = 32;

export const frozen: object[] = [];

export const dispatching = { active: false };

export const hasReported = (cause: unknown) =>
  isObject(cause) && (REPORTED in cause || frozen.includes(cause));

export const markReported = (cause: unknown) => {
  if (!isObject(cause)) return;

  if (Object.isExtensible(cause)) {
    Object.defineProperty(cause, REPORTED, { value: true });

    return;
  }

  if (!frozen.includes(cause)) {
    if (frozen.length >= FROZEN_LIMIT) frozen.shift();
    frozen.push(cause);
  }
};

export const snapshot = () => ({});

export const matches = (error: Error, { content }: { content: Error }) =>
  error.name === content.name && error.message === content.message;

export const collapse = () => {
  const visible = toasts.visibleToasts;

  for (const toast of visible)
    if (visible.find(matches.bind(undefined, toast.content))?.key !== toast.key)
      toasts.close(toast.key);
};

toasts.subscribe(collapse);

export const notify = ({
  detail: { error, handled, inline, surface },
}: Failure) => {
  if (
    !inline &&
    (["chart", "read", "render", "write"].includes(surface) ||
      (surface === "handler" && handled)) &&
    !toasts.visibleToasts.some(matches.bind(undefined, error))
  )
    toasts.add(error, { timeout: 8000 });
};

failures.addEventListener("failure", notify);

export const respond = (cause: unknown) => {
  if (!isRouteErrorResponse(cause)) return undefined;

  const data: unknown = cause.data;

  return { data, status: cause.status, statusText: cause.statusText };
};

export const report = (
  cause: unknown,
  detail: Partial<Omit<Failure["detail"], "error">> = {},
) => {
  if (dispatching.active) return;

  if (hasReported(cause)) return;

  const error = toError(cause);

  if (hasReported(error)) return;

  markReported(cause);
  markReported(error);

  const origin = inspect(error);

  if (Object.isExtensible(error)) Reflect.deleteProperty(error, ORIGIN);

  dispatching.active = true;

  try {
    failures.dispatchEvent(
      new CustomEvent("failure", {
        detail: {
          error,
          handled: true,
          ...(respond(cause) ?? respond(error.cause)),
          ...detail,
          folder: origin.folder ?? read(error) ?? detail.folder,
          snapshot: origin.snapshot ?? detail.snapshot ?? snapshot,
          source: origin.source ?? readSource(error) ?? detail.source,
          surface:
            origin.surface ?? detail.surface ?? partOf(error) ?? "render",
        },
      }),
    );
  } finally {
    dispatching.active = false;
  }
};

/** React returns the boundary's props, including the framework's snapshot callback. */
export const contains = (value: unknown): value is Details =>
  typeof value === "object" &&
  value !== null &&
  (!("folder" in value) ||
    value.folder === undefined ||
    typeof value.folder === "string") &&
  (!("snapshot" in value) ||
    value.snapshot === undefined ||
    typeof value.snapshot === "function") &&
  (!("source" in value) ||
    value.source === undefined ||
    typeof value.source === "string") &&
  (!("surface" in value) ||
    value.surface === undefined ||
    value.surface === "chart" ||
    value.surface === "resource");

export const describe = ({ errorBoundary }: Info): Details =>
  contains(errorBoundary?.props) ? errorBoundary.props : {};

export const locate = (info: Info) => describe(info).folder;

export const capture = (info: Info) => describe(info).snapshot;

export const caught = (cause: unknown, info: Info = {}) => {
  const details = describe(info);

  report(cause, {
    componentStack: info.componentStack,
    folder: details.folder,
    handled: true,
    inline: true,
    snapshot: details.snapshot,
    source: details.source ?? "boundary",
    surface: details.surface,
  });
};

export const recoverable = (
  cause: unknown,
  info: { componentStack?: null | string } = {},
) =>
  report(cause, {
    componentStack: info.componentStack,
    handled: true,
    inline: true,
    source: "recoverable",
    surface: "render",
  });

export const uncaught = (
  cause: unknown,
  info: { componentStack?: null | string } = {},
) =>
  report(cause, {
    componentStack: info.componentStack,
    handled: false,
    source: "uncaught",
  });

export const callbacks = {
  onCaughtError: caught,
  onRecoverableError: recoverable,
  onUncaughtError: uncaught,
};

export const read = (cause: unknown) =>
  isObject(cause) && FOLDER in cause && isText(cause[FOLDER])
    ? cause[FOLDER]
    : undefined;

export const readSource = (cause: unknown) =>
  isObject(cause) && SOURCE in cause && isText(cause[SOURCE])
    ? cause[SOURCE]
    : undefined;

/** Initial actor errors carry their detail until React reports them after rendering. */
export const note = (cause: unknown, detail: Details) => {
  if (
    cause instanceof Error &&
    Object.isExtensible(cause) &&
    !hasReported(cause)
  )
    Object.defineProperty(cause, ORIGIN, { configurable: true, value: detail });
};

/** Marks a rejected dynamic import as a resource failure before rethrowing to Suspense. */
export function markResource(
  folder: string,
  source: string,
  cause: unknown,
): never {
  note(cause, { folder, source, surface: "resource" });

  throw cause;
}

export const inspect = (cause: unknown): Details =>
  isObject(cause) && ORIGIN in cause && contains(cause[ORIGIN])
    ? cause[ORIGIN]
    : {};

export const MAX_CAUSE_DEPTH = 6;

export const isNumber = (value: unknown): value is number =>
  typeof value === "number";

export const isBoolean = (value: unknown): value is boolean =>
  typeof value === "boolean";

export const hasStatus = (error: Error): error is Error & { status: number } =>
  "status" in error && isNumber(error.status);

export const hasMethod = (error: Error): error is Error & { method: string } =>
  "method" in error && isText(error.method);

export const hasPath = (error: Error): error is Error & { path: string } =>
  "path" in error && isText(error.path);

export const hasCode = (
  error: Error,
): error is Error & { code: number | string } =>
  "code" in error && (isNumber(error.code) || isText(error.code));

export const describeCause = (
  cause: unknown,
  depth: number,
): ErrorSummary | string | undefined => {
  if (cause === undefined) return undefined;

  if (cause instanceof Error)
    return depth >= MAX_CAUSE_DEPTH
      ? `${cause.name}: ${cause.message}`
      : describeError(cause, depth + 1);

  if (isRouteErrorResponse(cause))
    return `${cause.status} ${cause.statusText || "Route failed"}`;

  if (isText(cause) || isNumber(cause) || isBoolean(cause))
    return String(cause);

  try {
    return JSON.stringify(cause) ?? toError(cause).message;
  } catch {
    return toError(cause).message;
  }
};

/** Flattens an Error and its recursive cause chain, preserving HTTP status, method, path, and code. */
export const describeError = (error: Error, depth = 0): ErrorSummary => {
  const summary: ErrorSummary = {
    message: error.message,
    name: error.name,
    stack: error.stack,
  };

  if (hasStatus(error)) summary.status = error.status;

  if (hasMethod(error)) summary.method = error.method;

  if (hasPath(error)) summary.path = error.path;

  if (hasCode(error)) summary.code = error.code;

  const cause = describeCause(error.cause, depth);

  if (cause !== undefined) summary.cause = cause;

  return summary;
};
