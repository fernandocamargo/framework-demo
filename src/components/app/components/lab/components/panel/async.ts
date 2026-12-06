export const forget =
  ({
    services: {
      lab: { forget },
    },
  }) =>
  () =>
    forget();

export const expire =
  ({
    services: {
      auth: { expire },
    },
  }) =>
  () =>
    expire();

export const revoke =
  ({
    services: {
      auth: { revoke },
    },
  }) =>
  () =>
    revoke();

export const sellOut =
  ({
    services: {
      products: { sellOut },
    },
  }) =>
  (id: number) =>
    sellOut(id);
