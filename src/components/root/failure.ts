export default ({
  services: {
    monitoring: { report },
  },
}) =>
  (failure) => {
    report(failure);
  };
