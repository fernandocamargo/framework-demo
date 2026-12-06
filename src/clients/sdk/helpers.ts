// The `call` of a host application's SDK, duplicated: mocked JSON
// published with the app, at the real API's paths with the query string in the file's name,
// and writes kept in the page's memory until it reloads. Never more than the real one: it
// resolves `{ data }`, fails the axios way, and takes no signal.

import type { AxiosRequestConfig } from "axios";
import { Array as Lists, Predicate, Schema } from "effect";

import type { Mock, Payload, Request } from "./types";

export const describe = (): Schema.Schema<Payload> =>
  Schema.Union([
    Schema.Boolean,
    Schema.Null,
    Schema.Number,
    Schema.String,
    Schema.Undefined,
    Schema.Array(payload),
    Schema.Record(Schema.String, payload),
  ]);

export const payload: Schema.Schema<Payload> = Schema.suspend(describe);

export function validate<Value>(
  value: Value,
): asserts value is Payload & Value {
  Schema.asserts(payload, value);
}

export const decode = <Value>(value: Value) => {
  validate(value);

  return value;
};

export const removed = Symbol("removed");

export const wrap = <Data>(data: Data) => ({ data });

export const unwrap = <Data>({ data }: { data: Data }) => data;

export const forget = () => undefined;

export const fail = (status: number, data: Payload) =>
  Promise.reject(
    Object.assign(new Error(`Request failed with status code ${status}`), {
      response: { data, status },
    }),
  );

export const fold = (search: URLSearchParams) => {
  search.sort();

  return search.size ? `.${search.toString()}` : "";
};

export const locate = (base: URL, url: string) => {
  const { pathname, searchParams } = new URL(url, base);

  return new URL(`.${pathname}${fold(searchParams)}.json`, base).href;
};

export const parse = (response: Response) =>
  response.ok
    ? response.json().then(decode).then(wrap)
    : response.text().then(fail.bind(undefined, response.status));

export const answer = (value: Payload | typeof removed) =>
  value === removed ? fail(404, "") : Promise.resolve(wrap(value));

export const read = (mock: Mock, key: string) =>
  mock.writes.has(key) ? answer(mock.writes.get(key)) : fetch(key).then(parse);

export const keep = <Value extends Payload | typeof removed>(
  mock: Mock,
  key: string,
  value: Value,
) => {
  mock.writes.set(key, value);

  return value;
};

export const current = (mock: Mock, key: string) =>
  read(mock, key).then(unwrap, forget);

/** A POST adds to the list kept at its path; a path with no list yet starts one. */
export const append = (existing: Payload, data: Request) => [
  ...(Lists.isArray<Payload>(existing) ? existing : []),
  data,
];

export const inherits = Object.prototype.isPrototypeOf.bind(Object.prototype);

export const merge = <Existing, Data extends object>(
  existing: Existing,
  data: Data,
) => ({
  ...(Predicate.isObject(existing) && inherits(existing)
    ? existing
    : undefined),
  ...data,
});

export const add = (
  mock: Mock,
  key: string,
  data: Request,
  existing: Payload,
) => {
  keep(mock, key, append(existing, data));

  return wrap(data);
};

export const change = (
  mock: Mock,
  key: string,
  data: Request,
  existing: Payload,
) => wrap(keep(mock, key, merge(existing, data)));

export const post = (mock: Mock, key: string, data: Request) =>
  current(mock, key).then(add.bind(undefined, mock, key, data));

export const patch = (mock: Mock, key: string, data: Request) =>
  current(mock, key).then(change.bind(undefined, mock, key, data));

export const put = (mock: Mock, key: string, data: Request) =>
  Promise.resolve(wrap(keep(mock, key, data)));

export const remove = (mock: Mock, key: string) => {
  keep(mock, key, removed);

  return Promise.resolve(wrap({}));
};

export const refuse = () => fail(405, "");

export const methods = {
  DELETE: remove,
  GET: read,
  PATCH: patch,
  POST: post,
  PUT: put,
};

export const isMethod = (method: string): method is keyof typeof methods =>
  method in methods;

export const call = (
  mock: Mock,
  url: string,
  data: Request,
  method: string,
  _headers: AxiosRequestConfig["headers"],
  _axiosOptions?: AxiosRequestConfig,
) => {
  const verb = method.toUpperCase();
  const key = locate(mock.base, url);

  return isMethod(verb) ? methods[verb](mock, key, data) : refuse();
};
