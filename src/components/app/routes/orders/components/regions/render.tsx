import { lazy, Suspense } from "react";
import { ErrorBoundary } from "react-error-boundary";

import { load } from "./helpers/map";
import { create } from "./helpers/tiles";

export const LiveMap = lazy(load);

export default ({
  className,
  flags: { liveMap },
  i18n: { caption, label, tile },
  max,
  routes: {
    location: { search: query },
  },
  search: { region },
  tiles,
}) => (
  <figure className={className}>
    <figcaption data-interim-static="">{caption}</figcaption>
    {liveMap && (
      <ErrorBoundary fallback={null}>
        <Suspense fallback={null}>
          <LiveMap tiles={tiles} />
        </Suspense>
      </ErrorBoundary>
    )}
    {!!tiles.length && (
      <ol aria-label={label}>
        {tiles.map(create.bind(undefined, query, region, max, tile))}
      </ol>
    )}
  </figure>
);
