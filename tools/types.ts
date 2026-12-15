export type StaticTask = {
  args: readonly string[];
  command: string;
  name: string;
};

export type StaticTaskResult = {
  code: number;
  durationMs: number;
  name: string;
  output: string;
};
