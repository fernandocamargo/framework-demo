export default ({
  params: { id },
  services: {
    products: { reviews },
  },
  signal,
}) => reviews(Number(id), signal);
