import type { NavigateOptions, To } from "react-router";

import { dismiss } from "@/components/app/components/modal/helpers/navigation";

import { select } from "./helpers/images";

export function checkPictures() {
  expect(select(["first.jpg", "second.jpg"], "thumbnail.jpg")).toEqual([
    "first.jpg",
    "second.jpg",
  ]);
  expect(select([], "thumbnail.jpg")).toEqual(["thumbnail.jpg"]);
  expect(select([], "")).toEqual([]);
}

export async function checkClosing() {
  const parameters = new URLSearchParams(
    "q=desk&category=desks&sort=price%3Adesc&page=2&extra=keep",
  );

  const navigate =
    vi.fn<(destination: number | To, options?: NavigateOptions) => void>();

  await dismiss(navigate, "/products", parameters);
  expect(navigate).toHaveBeenCalledExactlyOnceWith(
    {
      pathname: "/products",
      search: "q=desk&category=desks&sort=price%3Adesc&page=2&extra=keep",
    },
    { flushSync: true, preventScrollReset: true, viewTransition: true },
  );
  await dismiss(navigate, "/products", new URLSearchParams());
  expect(navigate).toHaveBeenLastCalledWith(
    { pathname: "/products", search: "" },
    { flushSync: true, preventScrollReset: true, viewTransition: true },
  );
}

test(
  "pictures use the product images before the thumbnail fallback",
  checkPictures,
);

test(
  "the modal handler returns to the catalogue with every search parameter",
  checkClosing,
);
