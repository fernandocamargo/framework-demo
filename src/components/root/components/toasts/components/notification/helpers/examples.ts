import { UNSTABLE_ToastQueue as ToastQueue } from "react-aria-components";

export const queue = new ToastQueue<Error>();
export const cause = new Error("Reviews unavailable");
export const toast = { content: cause, key: queue.add(cause) };
