export default ({
  params: { id },
  services: {
    orders: { get },
  },
  signal,
}) => get(Number(id), signal);
