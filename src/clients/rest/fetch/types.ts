export type Defaults = { base: string; headers: Record<string, string> };

export type Options = Omit<RequestInit, "headers"> & {
  headers?: Record<string, string>;
};
