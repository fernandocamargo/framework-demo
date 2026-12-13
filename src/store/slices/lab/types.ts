export type Settings = {
  expired: boolean;
  failureRate: number;
  force: 0 | 429 | 500;
  latency: number;
  offline: boolean;
  tokenMinutes: number;
};

export type Entry = {
  at: number;
  id: string;
  kind:
    | "failed"
    | "fault"
    | "read"
    | "refresh"
    | "request"
    | "retry"
    | "sentry"
    | "stale"
    | "write";
  text: string;
};

export type Lab = { entries: Entry[]; settings: Settings };
