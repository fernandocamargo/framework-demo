import type { Schema } from "effect";
import { Predicate } from "effect";
import type { ReactNode } from "react";
import { createElement, useSyncExternalStore } from "react";
import type {
  FieldPath,
  FieldValues,
  Resolver,
  UseFormProps,
} from "react-hook-form";
import { useForm } from "react-hook-form";

import type { Control, Field } from "./types.ts";

export type {
  Control,
  Field,
  Fields,
  Form,
  FormFromSchema,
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
  name: FieldPath<Input>,
): [string, Field<Input, FieldPath<Input>, Output>] => {
  return [
    name,
    {
      form,
      name,
      read: (read<Input, Output>).bind(undefined, form, name),
      subscribe: (subscribe<Input, Output>).bind(undefined, form, name),
    },
  ];
};

export const bind = <Input extends FieldValues, Output>(
  form: Control<Input, Output>,
  defaults: Input,
) => ({
  fields: Object.fromEntries(
    list(defaults).map((pair<Input, Output>).bind(undefined, form)),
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
) => Boolean(form.getFieldState(name).error);

export const clear = () => false;

export const FieldError = <Input extends FieldValues, Output>({
  children,
  field: { read, subscribe },
  id,
}: {
  children: ReactNode;
  field: Field<Input, FieldPath<Input>, Output>;
  id?: string;
}) => {
  const invalid = useSyncExternalStore(subscribe, read, clear);

  return invalid
    ? createElement("span", { id, role: "alert" }, children)
    : null;
};

/** Evaluates defaults against the folder's inputs before React Hook Form retains them. */
export const initialize = <Inputs, Values extends FieldValues>(
  defaults: ((inputs: Inputs) => Values) | Values,
  inputs: Inputs,
): Values => (typeof defaults === "function" ? defaults(inputs) : defaults);
