import { serve as configure } from "./helpers/configuration";
import type { Name } from "./types";

export const serve = () => (name: Name, selected: string) =>
  configure(name, selected);
