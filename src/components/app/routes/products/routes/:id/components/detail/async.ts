export default ({
  params: { id },
  services: {
    products: { get },
  },
  signal,
}) => get(Number(id), signal);
