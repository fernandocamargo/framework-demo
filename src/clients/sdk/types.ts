import type { AxiosRequestConfig } from "axios";

import type { removed } from "./helpers";

export type Payload =
  | boolean
  | null
  | number
  | ReadonlyArray<Payload>
  | string
  | undefined
  | { readonly [name: string]: Payload };

export type Request =
  | ReadonlyArray<Payload>
  | { readonly [name: string]: Payload };

export type Mock = { base: URL; writes: Map<string, Payload | typeof removed> };

export type Call = (
  url: string,
  data: Request,
  method: string,
  headers: AxiosRequestConfig["headers"],
  axiosOptions?: AxiosRequestConfig,
) => Promise<{ data: Payload }>;
