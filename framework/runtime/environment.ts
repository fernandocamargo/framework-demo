/**
 * The environment's values, kept in context around Root. The framework generates them
 * from the mode's `.env` files at build time, and a layer's `environment` marker
 * becomes `useEnvironment()`, which reads them with `use(Environment)`.
 */
import type { Environment as Values } from "#environment";
import { createContext, use } from "react";

export const Environment = createContext<Readonly<Partial<Values>>>(
  Object.freeze({}),
);

export const useEnvironment = () => use(Environment);
