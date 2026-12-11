import { describe } from "./helpers/profile";

export default ({ data: person, popoverId }) => ({
  ...describe(person),
  popoverId,
});
