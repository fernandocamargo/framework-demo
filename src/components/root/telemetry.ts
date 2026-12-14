export const listen =
  ({
    services: {
      telemetry: { observe },
    },
  }) =>
  (event) => {
    observe(event);
  };
