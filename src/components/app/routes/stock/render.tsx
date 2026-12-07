import { Group } from "react-aria-components";

import { createFigure, createProduct, createRow } from "./helpers/rows";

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
    {!!rows.length && (
      <Group aria-label={caption} tabIndex={0}>
        <table>
          <caption>{caption}</caption>
          <thead>
            <tr>
              <th scope="col">{category}</th>
              <th scope="col">{offers}</th>
              <th scope="col">{units}</th>
              <th scope="col">{value}</th>
              <th scope="col">{prices}</th>
            </tr>
          </thead>
          <tbody>{rows.map(createRow)}</tbody>
        </table>
      </Group>
    )}
    {!!shortest.length && (
      <section aria-labelledby="stock-shortest">
        <h3 id="stock-shortest">{title}</h3>
        <ul aria-label={label}>
          {shortest.map(createProduct.bind(undefined, stock))}
        </ul>
      </section>
    )}
  </article>
);
