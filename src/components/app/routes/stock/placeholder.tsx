import { Group } from "react-aria-components";

export default ({
  className,
  i18n: {
    figures: { low, out, products, units: unitsLabel, value: valueLabel },
    loading,
    shortest: { title: shortest },
    table: { caption, category, offers, prices, units, value },
    title,
  },
}) => (
  <article className={className} aria-busy="true">
    <header>
      <hgroup>
        <h2>{title}</h2>
        <output>{loading}</output>
      </hgroup>
    </header>
    <dl>
      <div>
        <dt>{products}</dt>
        <dd />
      </div>
      <div>
        <dt>{unitsLabel}</dt>
        <dd />
      </div>
      <div>
        <dt>{valueLabel}</dt>
        <dd />
      </div>
      <div>
        <dt>{out}</dt>
        <dd />
      </div>
      <div>
        <dt>{low}</dt>
        <dd />
      </div>
    </dl>
    <Group aria-label={caption}>
      <table>
        <caption>{caption}</caption>
        <thead>
          <tr>
            <th>{category}</th>
            <th>{offers}</th>
            <th>{units}</th>
            <th>{value}</th>
            <th>{prices}</th>
          </tr>
        </thead>
        <tbody aria-hidden="true">
          <tr>
            <td aria-hidden="true" colSpan={5} />
          </tr>
          <tr>
            <td aria-hidden="true" colSpan={5} />
          </tr>
          <tr>
            <td aria-hidden="true" colSpan={5} />
          </tr>
        </tbody>
      </table>
    </Group>
    <section>
      <h3>{shortest}</h3>
      <ul aria-hidden="true">
        <li />
        <li />
        <li />
        <li />
        <li />
      </ul>
    </section>
  </article>
);
