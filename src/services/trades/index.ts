export const load = () =>
  Promise.all([import("@/helpers/feed"), import("./helpers/feed")]);

export const open = async (
  subscribe: (receive: (text: string) => void) => () => void,
  signal: AbortSignal,
) => {
  const [{ iterate }, { watch: follow }] = await load();

  return iterate(follow(subscribe), signal);
};

export const watch =
  ({
    clients: {
      kraken: { subscribe },
    },
  }) =>
  (signal: AbortSignal) =>
    open(subscribe, signal);
