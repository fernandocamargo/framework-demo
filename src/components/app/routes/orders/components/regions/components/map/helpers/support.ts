export const supports = () => {
  if (typeof document === "undefined") return false;

  try {
    return Boolean(document.createElement("canvas").getContext("webgl2"));
  } catch {
    return false;
  }
};
