export const addOne =
  ({ async: { setStock }, i18n: { failed }, id, stock: { count } }) =>
  () =>
    setStock(id, count + 1, failed);

export const removeOne =
  ({ async: { setStock }, i18n: { failed }, id, stock: { count } }) =>
  () =>
    setStock(id, Math.max(0, count - 1), failed);
