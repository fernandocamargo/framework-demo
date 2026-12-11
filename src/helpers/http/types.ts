export type Wire = (url: string, init: RequestInit) => Promise<Response>;

export type RequestOptions = {
  query?: Record<string, number | string | undefined>;
  signal?: AbortSignal;
};
