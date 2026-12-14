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
      <section aria-busy={trades.length === 0} data-trades-body="">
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
        {trades.length === 0 && (
          <>
            <output>{waiting}</output>
            <svg aria-hidden="true" height="196" width="100%">
              <rect height="36" rx="4" width="100%" y="0" />
              <rect height="36" rx="4" width="100%" y="40" />
              <rect height="36" rx="4" width="100%" y="80" />
              <rect height="36" rx="4" width="100%" y="120" />
              <rect height="36" rx="4" width="100%" y="160" />
            </svg>
          </>
        )}
      </section>
    </section>
  );
};
