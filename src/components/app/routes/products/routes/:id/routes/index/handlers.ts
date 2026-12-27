import { leave } from "./helpers/navigation";

export const close = ({ navigate, parameters }) =>
  leave.bind(undefined, navigate, parameters);
