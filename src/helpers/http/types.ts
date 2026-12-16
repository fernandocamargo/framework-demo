export type Wire = (url: string, init: RequestInit) => Promise<Response>;

export type RequestOptions = {
  query?: Record<string, number | string | undefined>;
  signal?: AbortSignal;
};

export type ClientOptions = {
  authenticate?: boolean;
  backoff?: number;
  baseUrl: string;
  lab?: boolean;
  random?: () => number;
  wire: Wire;
};

export type HttpClient = {
  delete: <Value>(
    path: string,
    accepts: (body: unknown) => body is Value,
    options?: RequestOptions,
  ) => Promise<Value>;
  get: <Value>(
    path: string,
    accepts: (body: unknown) => body is Value,
    options?: RequestOptions,
  ) => Promise<Value>;
  patch: <Value, Body>(
    path: string,
    changes: Body,
    accepts: (body: unknown) => body is Value,
    options?: RequestOptions,
  ) => Promise<Value>;
  post: <Body>(path: string, body: Body) => Promise<void>;
};

export type HttpErrorDetails = {
  cause?: unknown;
  method?: string;
  path?: string;
};

export type HttpSlot = {
  client?: Promise<HttpClient>;
};

export type RefreshBody = {
  expiresInMins?: number;
  refreshToken?: string;
};

export type TokenHolder = {
  access?: string;
  refresh?: string;
};

export type TokenPair = {
  accessToken: string;
  refreshToken?: string;
};
