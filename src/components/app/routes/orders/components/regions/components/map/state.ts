export const description =
  "Show the map after its first frame, or retain the state tiles after a failure.";

export default () => ({
  loading: {
    description: "The map loads while the state tiles remain available.",
    on: { fail: "failed", load: "ready" },
  },
  ready: {
    description: "The map shows beside the state tiles.",
    on: { fail: "failed" },
  },
  failed: { description: "Only the state tiles remain after a map failure." },
});
