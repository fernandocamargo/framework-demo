export const addOne =
  ({ async: { setStock }, id, stock: { count } }) =>
  () =>
    setStock(id, count + 1);

export const removeOne =
  ({ async: { setStock }, id, stock: { count } }) =>
  () =>
    setStock(id, Math.max(0, count - 1));
