import { Link } from "react-router";

import Results from "./components/results";
import { create } from "./helpers/rows";

export default ({
  className,
  filter,
  filters,
  i18n: {
    empty: { clear, narrowed: noMatches, none },
    list,
    paging: { label, next, page: describe, previous },
    summary,
    title,
  },
  items,
  narrowed,
  paging: { next: nextPage, page, pages, previous: previousPage },
  query,
  routes: { outlet },
  total,
}) => (
  <section
    className={className}
    aria-labelledby="catalogue-title"
    itemType="https://schema.org/OfferCatalog"
    itemScope
  >
    <Results
      filter={filter}
      filters={filters}
      query={query}
      summary={summary}
      title={title}
      total={total}
    />
    {!items.length ? (
      <section aria-label={none}>
        <h3>{none}</h3>
        <p>{narrowed ? noMatches : none}</p>
        <Link to="/products" viewTransition>
          {clear}
        </Link>
      </section>
    ) : (
      <ul aria-label={list} data-stagger="">
        {items.map(create.bind(undefined, query))}
      </ul>
    )}
    {pages > 1 && (
      <nav aria-label={label}>
        {previousPage ? (
          <Link to={previousPage} viewTransition>
            {previous}
          </Link>
        ) : (
          <span aria-disabled="true">{previous}</span>
        )}
        <span>{describe({ page, pages })}</span>
        {nextPage ? (
          <Link to={nextPage} viewTransition>
            {next}
          </Link>
        ) : (
          <span aria-disabled="true">{next}</span>
        )}
      </nav>
    )}
    {outlet}
  </section>
);
