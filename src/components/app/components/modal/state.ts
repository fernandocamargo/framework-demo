import { create } from "./helpers/intent";

export const context = () => ({ intent: create() });

export default () => ({});
