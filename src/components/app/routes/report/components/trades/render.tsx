import { Group } from "react-aria-components";

import { render } from "./helpers/rows";

export default ({
  className,
  feed: trades,
  i18n: { buy, price, sell, side, size, source, time, title, waiting },
}) => {
  return (
    <section
      className={className}
      aria-labelledby="kraken-trades"
      aria-busy={trades.length === 0 || undefined}
    >
      <header>
        <h3 id="kraken-trades">{title}</h3>
        {trades.length === 0 && <output>{waiting}</output>}
        <a href="https://www.kraken.com/prices/bitcoin">{source}</a>
      </header>
      {
        <Group aria-label={title} tabIndex={0}>
          <table aria-labelledby="kraken-trades">
            <thead>
              <tr>
                <th scope="col">{time}</th>
                <th scope="col">{side}</th>
                <th scope="col">{price}</th>
                <th scope="col">{size}</th>
              </tr>
            </thead>
            {!!trades.length && (
              <tbody>{trades.map(render.bind(undefined, { buy, sell }))}</tbody>
            )}
            {trades.length === 0 && (
              <tbody aria-hidden="true">
                <tr>
                  <td aria-hidden="true" colSpan={4} />
                </tr>
              </tbody>
            )}
          </table>
        </Group>
      }
    </section>
  );
};
