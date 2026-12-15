import { row } from "./helpers/row";

export default ({
  available,
  className,
  i18n: { empty, events, title, unavailable },
  issues,
}) => (
  <section className={className} aria-label={title}>
    <h3>{title}</h3>
    {!available && <p>{unavailable}</p>}
    {available && issues.length === 0 && <p>{empty}</p>}
    {!!issues.length && <ul>{issues.map(row.bind(undefined, events))}</ul>}
  </section>
);
