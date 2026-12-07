import { Link } from "react-router";

import { change } from "@/components/app/routes/orders/helpers/search";

import { prevent } from "./helpers/links";
import { create } from "./helpers/rows";

export default ({
  className,
  i18n: {
    clear,
    empty: { none, region: describeEmpty },
    items,
    label,
    list,
    number,
    paging: { label: pagesLabel, next, page: describePage, previous },
    summary: describeSummary,
  },
  name,
  orders,
  page,
  pages,
  region,
  routes: {
    location: { search: query },
  },
  summary,
}) => {
  const previousAddress = change(
    query,
    "page",
    page === 2 ? "" : String(page - 1),
  );

  const nextAddress = change(query, "page", String(page + 1));

  return (
    <section className={className} aria-label={label}>
      <header>
        <output>{describeSummary(summary)}</output>
      </header>
      {!orders.length ? (
        <section aria-label={none}>
          <h3>{none}</h3>
          <p>{region ? describeEmpty({ name }) : none}</p>
          <Link to="/orders">{clear}</Link>
        </section>
      ) : (
        <ul aria-label={list}>
          {orders.map(create.bind(undefined, query, number, items))}
        </ul>
      )}
      {pages > 1 && (
        <nav aria-label={pagesLabel}>
          <Link
            className="react-aria-Link"
            aria-disabled={page <= 1 || undefined}
            data-disabled={page <= 1 || undefined}
            to={page > 1 ? previousAddress : `/orders${query}`}
            preventScrollReset
            onClick={page > 1 ? undefined : prevent}
            role={page <= 1 ? "link" : undefined}
            tabIndex={0}
          >
            {previous}
          </Link>
          <span>{describePage({ page, pages })}</span>
          <Link
            className="react-aria-Link"
            aria-disabled={page >= pages || undefined}
            data-disabled={page >= pages || undefined}
            to={page < pages ? nextAddress : `/orders${query}`}
            preventScrollReset
            onClick={page < pages ? undefined : prevent}
            role={page >= pages ? "link" : undefined}
            tabIndex={0}
          >
            {next}
          </Link>
        </nav>
      )}
    </section>
  );
};
