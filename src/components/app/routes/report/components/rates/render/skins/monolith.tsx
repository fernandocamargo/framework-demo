import Export from "@/components/app/routes/report/components/export";
import {
  createFigure,
  createLocation,
  createMetadata,
  createMove,
  createQuote,
} from "@/components/app/routes/report/components/rates/helpers/rows";
import { Table } from "@/components/app/routes/report/components/rates/helpers/table";
import Trades from "@/components/app/routes/report/components/trades";
import { read } from "@/components/app/routes/report/helpers/rows";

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
    <section
      className={className}
      aria-labelledby="report-rates"
      data-render-skin="monolith"
    >
      <div className="cockpit">
        <div className="stage">
          <header className="hero">
            <h3 id="report-rates">{i18n.headline(headline)}</h3>
            <p>
              <span itemProp="abstract">
                {description}
                {" · "}
              </span>
              {asOf && (
                <>
                  <time dateTime={asOf} itemProp="dateModified">
                    {dated}
                  </time>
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
            {!!figures.length && (
              <dl>{figures.map(createFigure.bind(undefined, figureLabels))}</dl>
            )}
          </header>
          {asOf && !!rows.length && (
            <div className="toolbar">
              <Export date={asOf} rows={rows.map(read)} />
            </div>
          )}
          {!!rows.length && (
            <div className="quotes">
              <Table
                caption={caption}
                columns={[currency, rate, change, low, high]}
              >
                {rows.map(createQuote.bind(undefined, range))}
              </Table>
            </div>
          )}
          {!!locations.length && (
            <details className="places">
              <summary>{title}</summary>
              <ul>{locations.map(createLocation.bind(undefined, summary))}</ul>
            </details>
          )}
        </div>
        <aside className="rail">
          <div className="tape">
            <Trades />
          </div>
          {!!moves.length && (
            <section aria-labelledby="report-moves">
              <h3 id="report-moves">{i18n.moves}</h3>
              <ul>{moves.map(createMove)}</ul>
            </section>
          )}
        </aside>
      </div>
    </section>
  );
};
