import { identify } from "./helpers/products";

export default ({
  disclosure,
  routes: {
    location: { pathname },
  },
  session: {
    lab: {
      entries,
      settings,
      settings: { change },
    },
  },
}) => ({
  ...settings,
  change,
  disclosure,
  entries,
  product: identify(pathname),
});
