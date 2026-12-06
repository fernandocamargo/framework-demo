import { matchPath } from "react-router";

export const identify = (pathname: string) => {
  const matched = matchPath("/products/:id/edit", pathname);
  const id = Number(matched?.params.id);

  return Number.isInteger(id) && id > 0 ? id : undefined;
};
