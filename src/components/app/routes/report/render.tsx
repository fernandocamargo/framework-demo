import Rates from "./components/rates";

export default ({ className, days, i18n: { deck, source, title } }) => (
  <article
    className={className}
    aria-labelledby="report-headline"
    itemType="https://schema.org/Report"
    itemScope
  >
    <header>
      <hgroup>
        <h2 id="report-headline" itemProp="headline">
          {title}
        </h2>
        <p itemProp="abstract">{deck({ days })}</p>
      </hgroup>
      <p className="source">
        <a href="https://frankfurter.dev/">{source}</a>
      </p>
    </header>
    <Rates description={deck({ days })} rateSource={source} />
  </article>
);
