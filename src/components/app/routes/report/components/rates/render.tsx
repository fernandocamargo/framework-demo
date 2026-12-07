import { Group } from "react-aria-components";

import Export from "@/components/app/routes/report/components/export";
import { read } from "@/components/app/routes/report/components/export/helpers";
import Trades from "@/components/app/routes/report/components/trades";

import {
  createFigure,
  createLocation,
  createMetadata,
  createMove,
  createQuote,
} from "./helpers/rows";

export default ({
  asOf,
  className,
  dated,
  description,
  figures,
  headline,
  i18n,
  i18n: {
    figures: figureLabels,
    places: { source, summary, title, unavailable },
    table: { caption, change, currency, high, low, range, rate },
  },
  locations,
  moves,
  placesAvailable,
  rateSource,
  rows,
}) => {
  const metadata = figures.slice(0, 3);

  return (
    <section className={className} aria-labelledby="report-rates">
      <h3 id="report-rates">{i18n.headline(headline)}</h3>
      <p>
        <span itemProp="abstract">
          {description}
          {" · "}
        </span>
        {asOf && (
          <>
            <time dateTime={asOf}>{dated}</time>
            {" · "}
          </>
        )}
        <a href="https://frankfurter.dev/">{rateSource}</a>
        {" · "}
        {placesAvailable ? (
          <a href="https://github.com/trevorblades/countries">{source}</a>
        ) : (
          unavailable
        )}
        {!!metadata.length && (
          <span>
            {metadata.map(createMetadata.bind(undefined, figureLabels))}
          </span>
        )}
      </p>
      <p>
        {asOf && (
          <>
            <time dateTime={asOf} itemProp="dateModified">
              {dated}
            </time>
            {" · "}
          </>
        )}
        {placesAvailable ? (
          <a href="https://github.com/trevorblades/countries">{source}</a>
        ) : (
          unavailable
        )}
      </p>
      {!!figures.length && (
        <dl>{figures.map(createFigure.bind(undefined, figureLabels))}</dl>
      )}
      <Trades />
      {asOf && !!rows.length && <Export date={asOf} rows={rows.map(read)} />}
      {!!rows.length && (
        <Group aria-label={caption} tabIndex={0}>
          <table>
            <caption>{caption}</caption>
            <thead>
              <tr>
                <th scope="col">{currency}</th>
                <th scope="col">{rate}</th>
                <th scope="col">{change}</th>
                <th scope="col">{low}</th>
                <th scope="col">{high}</th>
              </tr>
            </thead>
            <tbody>{rows.map(createQuote.bind(undefined, range))}</tbody>
          </table>
        </Group>
      )}
      {!!locations.length && (
        <details className="places">
          <summary>{title}</summary>
          <ul>{locations.map(createLocation.bind(undefined, summary))}</ul>
        </details>
      )}
      {!!moves.length && (
        <section aria-labelledby="report-moves">
          <h3 id="report-moves">{i18n.moves}</h3>
          <ul>{moves.map(createMove)}</ul>
        </section>
      )}
    </section>
  );
};
