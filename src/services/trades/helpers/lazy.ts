export const load = () =>
  Promise.all([import("@/helpers/feed"), import("./feed")]);

export const open = async (
  subscribe: (receive: (text: string) => void) => () => void,
  signal: AbortSignal,
) => {
  const [{ iterate }, { watch }] = await load();

  return iterate(watch(subscribe), signal);
};
