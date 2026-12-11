export type Wire = (url: string, init: RequestInit) => Promise<Response>;

export type RequestOptions = {
  query?: Record<string, number | string | undefined>;
  signal?: AbortSignal;
};

export type Attempt = {
  address: string;
  body?: string;
  credentials: RequestCredentials;
  headers?: Record<string, string>;
  method: "DELETE" | "GET" | "PATCH" | "POST";
  retryCount: number;
  signal?: AbortSignal;
};

export type Transport = {
  authenticate: boolean;
  backoff: number;
  baseUrl: string;
  lab: boolean;
  random: () => number;
  wire: Wire;
};

export type WaitState = {
  onAbort?: () => void;
  timer?: ReturnType<typeof setTimeout>;
};
