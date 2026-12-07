import { Group } from "react-aria-components";

export default ({
  className,
  i18n: {
    loading,
    table: { caption, change, currency, high, low, rate },
    title,
  },
}) => (
  <section className={className} aria-busy="true">
    <h3>{title}</h3>
    <output>{loading}</output>
    <Group aria-label={caption}>
      <table aria-hidden="true">
        <caption>{caption}</caption>
        <thead>
          <tr>
            <th>{currency}</th>
            <th>{rate}</th>
            <th>{change}</th>
            <th>{low}</th>
            <th>{high}</th>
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
          <tr>
            <td aria-hidden="true" colSpan={5} />
          </tr>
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
  </section>
);
