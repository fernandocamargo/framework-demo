export default async ({
  services: {
    trams: { watch },
  },
  signal,
}) => watch(signal);
