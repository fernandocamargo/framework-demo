export const match = { live: false };

export default ({
  services: {
    lab: { observe },
  },
}) =>
  (event) => {
    observe(event);
  };
