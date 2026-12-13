export const clamp = (index: number, total: number) =>
  total > 0 ? Math.max(0, Math.min(index, total - 1)) : 0;

export const advance = (index: number, total: number) =>
  total > 0 ? (clamp(index, total) + 1) % total : 0;

export const rewind = (index: number, total: number) =>
  total > 0 ? (clamp(index, total) - 1 + total) % total : 0;

export const dispatchSelect = (
  send: (event: { index: number; type: "select" }) => void,
  index: number,
) => {
  send({ index, type: "select" });
};
