import { lazy, Suspense } from "react";

import Modal from "@/components/app/components/modal";
import type { Query } from "@/services/products/types";

import Filters from "./components/filters";
import { TITLE } from "./routes/:id/constants";
import { connect } from "./routes/:id/helpers/outlet";

export const matches = (pathname: string) => pathname.endsWith("/edit");

export const load = () => import("./routes/:id/routes/edit");

export const Editor = lazy(load);

export const filters = {
  category: "",
  order: "asc",
  page: 1,
  q: "",
  sort: "title",
} satisfies Query;

export default ({
  className,
  i18n: { loading, title },
  routes: {
    location: { pathname },
  },
}) => {
  return (
    <section className={className} aria-busy="true">
      <header>
        <h2>{title}</h2>
        <output>{loading}</output>
      </header>
      <fieldset disabled>
        <Filters filters={filters} categories={[]} />
      </fieldset>
      <ul aria-hidden="true">
        <li>
          <span />
        </li>
        <li>
          <span />
        </li>
        <li>
          <span />
        </li>
        <li>
          <span />
        </li>
        <li>
          <span />
        </li>
        <li>
          <span />
        </li>
        <li>
          <span />
        </li>
        <li>
          <span />
        </li>
        <li>
          <span />
        </li>
        <li>
          <span />
        </li>
        <li>
          <span />
        </li>
        <li>
          <span />
        </li>
      </ul>
      <nav aria-hidden="true">
        <span />
      </nav>
      {matches(pathname) && (
        <Suspense fallback={null}>
          <Modal labelledBy={TITLE} pathname="/products">
            {connect.bind(undefined, <Editor inert />)}
          </Modal>
        </Suspense>
      )}
    </section>
  );
};
