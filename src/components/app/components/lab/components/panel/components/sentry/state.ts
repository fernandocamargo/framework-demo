export const description =
  "Controls isolated read and render failure probes inside the Sentry inspector without tripping the lab drawer.";

export const context = () => ({});

export default () => ({
  idle: {
    description: "No probe mounted.",
    on: {
      armRead: { target: "probingRead" },
      armRender: { target: "probingRender" },
    },
  },
  probingRead: {
    description: "Read-surface probe mounted in its own Suspense boundary.",
    on: {
      armRender: { target: "probingRender" },
      reset: { target: "idle" },
    },
  },
  probingRender: {
    description: "Render-surface probe mounted in its own error boundary.",
    on: {
      armRead: { target: "probingRead" },
      reset: { target: "idle" },
    },
  },
});

export const examples = {
  idle: { context: {} },
  probingRead: { context: {} },
  probingRender: { context: {} },
};
