import { sendFailure } from "./helpers";

export default ({ env: { failuresUrl } }) => ({
  send: sendFailure.bind(undefined, failuresUrl),
});
