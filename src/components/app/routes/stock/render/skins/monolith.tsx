import Table from "@/components/app/components/table";
import {
  createFigure,
  createProduct,
  createRow,
} from "@/components/app/routes/stock/helpers/rows";

export default ({
  asOf,
  className,
  dated,
  deck,
  figures,
  headline,
  i18n: {
    deck: describe,
    figures: labels,
    headline: announce,
    shortest: { label, title },
    stock,
    table: { caption, category, offers, prices, units, value },
  },
  rows,
  shortest,
}) => (
  <article
    className={className}
    aria-labelledby="stock-headline"
    data-render-skin="monolith"
    itemType="https://schema.org/Report"
    itemScope
  >
    <header>
      <hgroup>
        <h2 id="stock-headline" itemProp="headline">
          {announce(headline)}
        </h2>
        <p itemProp="abstract">{describe(deck)}</p>
      </hgroup>
      <time dateTime={asOf} itemProp="dateCreated">
        {dated}
      </time>
    </header>
    {!!figures.length && (
      <dl>{figures.map(createFigure.bind(undefined, labels))}</dl>
    )}
    <div className="board">
      {!!rows.length && (
        <div className="categories">
          <Table
            caption={caption}
            columns={[category, offers, units, value, prices]}
          >
            {rows.map(createRow)}
          </Table>
        </div>
      )}
      {!!shortest.length && (
        <section aria-labelledby="stock-shortest">
          <h3 id="stock-shortest">{title}</h3>
          <ul aria-label={label}>
            {shortest.map(createProduct.bind(undefined, stock))}
          </ul>
        </section>
      )}
    </div>
  </article>
);
