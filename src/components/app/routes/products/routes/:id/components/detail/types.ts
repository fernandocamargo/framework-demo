export type Context = {
  index: number;
};

export type Events = {
  next: Record<never, never>;
  previous: Record<never, never>;
  select: { index: number };
};
