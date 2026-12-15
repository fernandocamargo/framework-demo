export default ({
  className,
  i18n: {
    figures: {
      base: figureBase,
      currencies: figureCurrencies,
      days: figureDays,
      gains: figureGains,
      losses: figureLosses,
    },
    loading,
    table: { change, currency, high, low, rate },
  },
}) => (
  <section className={className} aria-busy="true">
    <h3 aria-hidden="true" data-placeholder-heading="">
      &nbsp;
    </h3>
    <p>
      <output data-loading-text="">{loading}</output>
    </p>
    <dl aria-hidden="true">
      <div>
        <dt>{figureBase}</dt>
        <dd>
          <span data-placeholder-bar="" />
        </dd>
      </div>
      <div>
        <dt>{figureCurrencies}</dt>
        <dd>
          <span data-placeholder-bar="" />
        </dd>
      </div>
      <div>
        <dt>{figureDays}</dt>
        <dd>
          <span data-placeholder-bar="" />
        </dd>
      </div>
      <div>
        <dt>{figureGains}</dt>
        <dd>
          <span data-placeholder-bar="" />
        </dd>
      </div>
      <div>
        <dt>{figureLosses}</dt>
        <dd>
          <span data-placeholder-bar="" />
        </dd>
      </div>
    </dl>
    <div aria-hidden="true" data-trades-placeholder="" />
    <div aria-hidden="true" data-rates-table-placeholder="">
      <table>
        <thead>
          <tr>
            <th scope="col">{currency}</th>
            <th scope="col">{rate}</th>
            <th scope="col">{change}</th>
            <th scope="col">{low}</th>
            <th scope="col">{high}</th>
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
            <td aria-hidden="true">
              <span data-placeholder-bar="" />
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
);
