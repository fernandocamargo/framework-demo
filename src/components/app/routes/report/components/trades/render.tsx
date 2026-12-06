import { render } from "./helpers/rows";

export default ({
  className,
  feed: trades,
  i18n: { buy, price, sell, side, size, source, time, title, waiting },
}) => {
  return (
    <section className={className} aria-labelledby="kraken-trades">
      <header>
        <h3 id="kraken-trades">{title}</h3>
        <a href="https://www.kraken.com/prices/bitcoin">{source}</a>
      </header>
      {!!trades.length && (
        <table aria-labelledby="kraken-trades">
          <thead>
            <tr>
              <th scope="col">{time}</th>
              <th scope="col">{side}</th>
              <th scope="col">{price}</th>
              <th scope="col">{size}</th>
            </tr>
          </thead>
          <tbody>{trades.map(render.bind(undefined, { buy, sell }))}</tbody>
        </table>
      )}
      {trades.length === 0 && <p>{waiting}</p>}
    </section>
  );
};
