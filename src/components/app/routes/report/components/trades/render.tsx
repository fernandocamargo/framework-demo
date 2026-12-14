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
            <table aria-hidden="true">
              <thead>
                <tr>
                  <th scope="col">{time}</th>
                  <th scope="col">{side}</th>
                  <th scope="col">{price}</th>
                  <th scope="col">{size}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td aria-hidden="true">
                    <span data-placeholder-bar="" />
                  </td>
                  <td aria-hidden="true">
                    <span data-placeholder-bar="" />
                  </td>
                  <td aria-hidden="true">
                    <span data-placeholder-bar="" />
                  </td>
                  <td aria-hidden="true">
                    <span data-placeholder-bar="" />
                  </td>
                </tr>
                <tr>
                  <td aria-hidden="true">
                    <span data-placeholder-bar="" />
                  </td>
                  <td aria-hidden="true">
                    <span data-placeholder-bar="" />
                  </td>
                  <td aria-hidden="true">
                    <span data-placeholder-bar="" />
                  </td>
                  <td aria-hidden="true">
                    <span data-placeholder-bar="" />
                  </td>
                </tr>
                <tr>
                  <td aria-hidden="true">
                    <span data-placeholder-bar="" />
                  </td>
                  <td aria-hidden="true">
                    <span data-placeholder-bar="" />
                  </td>
                  <td aria-hidden="true">
                    <span data-placeholder-bar="" />
                  </td>
                  <td aria-hidden="true">
                    <span data-placeholder-bar="" />
                  </td>
                </tr>
                <tr>
                  <td aria-hidden="true">
                    <span data-placeholder-bar="" />
                  </td>
                  <td aria-hidden="true">
                    <span data-placeholder-bar="" />
                  </td>
                  <td aria-hidden="true">
                    <span data-placeholder-bar="" />
                  </td>
                  <td aria-hidden="true">
                    <span data-placeholder-bar="" />
                  </td>
                </tr>
                <tr>
                  <td aria-hidden="true">
                    <span data-placeholder-bar="" />
                  </td>
                  <td aria-hidden="true">
                    <span data-placeholder-bar="" />
                  </td>
                  <td aria-hidden="true">
                    <span data-placeholder-bar="" />
                  </td>
                  <td aria-hidden="true">
                    <span data-placeholder-bar="" />
                  </td>
                </tr>
              </tbody>
            </table>
          </>
        )}
      </section>
    </section>
  );
};
