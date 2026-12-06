import { sample } from "./props";

export default {
  productEditor: {},
  saveAnyway: {},
  typical: {},
};

export const routes = {
  saveAnyway: { data: { ...sample, stock: 8, title: "My lamp" } },
  typical: { data: sample },
};
