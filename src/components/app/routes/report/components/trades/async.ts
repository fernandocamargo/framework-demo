export default async ({
  services: {
    trades: { watch },
  },
  signal,
}) => watch(signal);
