export const describe = (cause: unknown) =>
  cause instanceof Error ? cause.message : String(cause);
