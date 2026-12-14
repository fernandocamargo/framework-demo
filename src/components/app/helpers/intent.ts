export const create = () => new EventTarget();

export const matches = (value: unknown): value is EventTarget =>
  typeof value === "object" &&
  value !== null &&
  Object.prototype.isPrototypeOf.call(EventTarget.prototype, value);

export const send = (target: EventTarget) =>
  target.dispatchEvent(new Event("close", { cancelable: true }));
