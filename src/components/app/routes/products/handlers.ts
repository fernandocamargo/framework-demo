import { navigate as change } from "./helpers/navigation";

export const nextPage = ({ paging: { next }, routes: { navigate } }) =>
  change.bind(undefined, navigate, next);

export const previousPage = ({ paging: { previous }, routes: { navigate } }) =>
  change.bind(undefined, navigate, previous);
