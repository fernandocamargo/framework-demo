import { describe } from "./helpers/profile";

export default ({ popoverId, routes: { data: person } }) => ({
  ...describe(person),
  popoverId,
});
