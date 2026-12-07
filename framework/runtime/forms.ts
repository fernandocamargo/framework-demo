import type { Schema } from "effect";
import { Predicate } from "effect";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { createElement, isValidElement, useSyncExternalStore } from "react";
import type {
  FieldPath,
  FieldValues,
  Resolver,
  UseFormProps,
} from "react-hook-form";
import { useForm } from "react-hook-form";

import type { Control, Field, FieldMessages, NativeChange } from "./types.ts";

export type {
  Control,
  Field,
  Fields,
  Form,
  FormFromSchema,
  FormOptions,
  InitialValues,
  NativeField,
} from "./types.ts";

export const resolve = <Input extends FieldValues, Output>(
  load: () => Promise<{
    default: Schema.Codec<Output, Input, never, unknown>;
  }>,
): Resolver<Input, unknown, Output> =>
  (validate<Input, Output>).bind(undefined, load);

export const validate = async <Input extends FieldValues, Output>(
  load: () => Promise<{
    default: Schema.Codec<Output, Input, never, unknown>;
  }>,
  ...[values, context, options]: Parameters<Resolver<Input, unknown, Output>>
) => {
  const submitted = structuredClone(values);

  const [{ effectTsResolver }, { default: schema }] = await Promise.all([
    import("@hookform/resolvers/effect-ts"),
    load(),
  ]);

  return effectTsResolver<Input, unknown, Output>(schema)(
    submitted,
    context,
    options,
  );
};

export const Mount = <Input extends FieldValues, Output>(
  options: UseFormProps<Input, unknown, Output>,
) => {
  useForm(options);

  return null;
};

export function list<Input extends FieldValues>(
  value: Input,
): FieldPath<Input>[];
export function list(value: FieldValues): string[] {
  return Object.entries(value).flatMap(descend.bind(undefined, ""));
}

export const descend = (
  prefix: string,
  [key, value]: [string, unknown],
): string[] => {
  const name = prefix ? `${prefix}.${key}` : key;

  return [
    name,
    ...(Predicate.isObjectOrArray(value)
      ? Object.entries(value).flatMap(descend.bind(undefined, name))
      : []),
  ];
};

export const pair = <Input extends FieldValues, Output>(
  form: Control<Input, Output>,
  identifier: string,
  name: FieldPath<Input>,
): [string, Field<Input, FieldPath<Input>, Output>] => {
  return [
    name,
    {
      change: (change<Input, Output>).bind(undefined, form, name),
      form,
      id: `${identifier}-${name}-error`,
      name,
      read: (read<Input, Output>).bind(undefined, form, name),
      subscribe: (subscribe<Input, Output>).bind(undefined, form, name),
    },
  ];
};

export const bind = <Input extends FieldValues, Output>(
  form: Control<Input, Output>,
  defaults: Input,
  identifier = "form",
) => ({
  fields: Object.fromEntries(
    list(defaults).map((pair<Input, Output>).bind(undefined, form, identifier)),
  ),
  submit: form.handleSubmit,
});

export const subscribe = <Input extends FieldValues, Output>(
  form: Control<Input, Output>,
  name: FieldPath<Input>,
  callback: () => void,
) =>
  form.subscribe({ callback, exact: true, formState: { errors: true }, name });

export const read = <Input extends FieldValues, Output>(
  form: Control<Input, Output>,
  name: FieldPath<Input>,
) => {
  const error = form.getFieldState(name).error;

  return error ? (error.message ?? error.type) : undefined;
};

export const clear = () => undefined;

export const FieldError = <Input extends FieldValues, Output>({
  children,
  field: { id, read, subscribe },
}: {
  children: FieldMessages | ReactNode;
  field: Field<Input, FieldPath<Input>, Output>;
}) => {
  const issue = useSyncExternalStore(subscribe, read, clear);

  return issue !== undefined
    ? createElement("span", { id }, select(children, issue))
    : null;
};

/** Evaluates defaults against the folder's inputs before React Hook Form retains them. */
export const initialize = <Inputs, Values extends FieldValues>(
  defaults: ((inputs: Inputs) => Values) | Values,
  inputs: Inputs,
): Values => (typeof defaults === "function" ? defaults(inputs) : defaults);

/** The resolver preserves the schema's message annotation as the issue key. */
export const isMessages = (
  messages: FieldMessages | ReactNode,
): messages is FieldMessages =>
  Predicate.hasProperty(messages, "default") && !isValidElement(messages);

export const select = (
  messages: FieldMessages | ReactNode,
  issue: string,
): ReactNode =>
  isMessages(messages)
    ? Object.hasOwn(messages, issue)
      ? (messages[issue] ?? messages.default)
      : messages.default
    : messages;

/** Each native binding observes only its own issue. RHF owns the registration ref. */
export const RenderControl = <Input extends FieldValues, Output>({
  "aria-describedby": describedBy,
  field: { change: onChange, form, id, name, read, subscribe },
  tag,
  ...properties
}: ComponentPropsWithoutRef<"input" | "select" | "textarea"> & {
  field: Field<Input, FieldPath<Input>, Output>;
  tag: "input" | "select" | "textarea";
}) => {
  const issue = useSyncExternalStore(subscribe, read, clear);
  const invalid = issue !== undefined;

  return createElement(tag, {
    ...properties,
    ...form.register(name),
    "aria-describedby": invalid
      ? [describedBy, id].filter(Boolean).join(" ")
      : describedBy,
    "aria-errormessage": invalid ? id : undefined,
    "aria-invalid": invalid,
    onBlur: onChange,
    onChange,
  });
};

/** Number inputs expose an empty value for both missing and malformed input. */
export const change = <Input extends FieldValues, Output>(
  form: Control<Input, Output>,
  name: FieldPath<Input>,
  event: NativeChange,
) =>
  form.register(name)[event.type === "blur" ? "onBlur" : "onChange"](
    event.target.validity.badInput
      ? {
          target: { name: event.target.name, value: "NaN" },
          type: event.type,
        }
      : event,
  );
