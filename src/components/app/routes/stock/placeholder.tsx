export default ({
  className,
  i18n: {
    figures: {
      low: figureLow,
      out: figureOut,
      products: figureProducts,
      units: figureUnits,
      value: figureValue,
    },
    loading,
    shortest: { title },
    table: { caption, category, offers, prices, units, value },
  },
}) => (
  <article className={className} aria-busy="true" aria-label={loading}>
    <header aria-hidden="true">
      <hgroup>
        <h2>
          <span data-placeholder-bar="" />
        </h2>
        <p>
          <span data-placeholder-bar="" />
        </p>
      </hgroup>
      <time>
        <span data-placeholder-bar="" />
      </time>
    </header>
    <dl aria-hidden="true">
      <div>
        <dt>{figureProducts}</dt>
        <dd>
          <span data-placeholder-bar="" />
        </dd>
      </div>
      <div>
        <dt>{figureUnits}</dt>
        <dd>
          <span data-placeholder-bar="" />
        </dd>
      </div>
      <div>
        <dt>{figureValue}</dt>
        <dd>
          <span data-placeholder-bar="" />
        </dd>
      </div>
      <div>
        <dt>{figureOut}</dt>
        <dd>
          <span data-placeholder-bar="" />
        </dd>
      </div>
      <div>
        <dt>{figureLow}</dt>
        <dd>
          <span data-placeholder-bar="" />
        </dd>
      </div>
    </dl>
    <div aria-hidden="true" data-stock-table-placeholder="">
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
        </tbody>
      </table>
    </div>
    <section aria-hidden="true">
      <h3>{title}</h3>
      <ul>
        <li>
          <span data-placeholder-bar="" />
          <span data-placeholder-bar="" />
        </li>
        <li>
          <span data-placeholder-bar="" />
          <span data-placeholder-bar="" />
        </li>
        <li>
          <span data-placeholder-bar="" />
          <span data-placeholder-bar="" />
        </li>
        <li>
          <span data-placeholder-bar="" />
          <span data-placeholder-bar="" />
        </li>
        <li>
          <span data-placeholder-bar="" />
          <span data-placeholder-bar="" />
        </li>
      </ul>
    </section>
  </article>
);
