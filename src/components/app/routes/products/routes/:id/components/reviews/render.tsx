import { render, renderCount, renderMean } from "./helpers/markup";

export default ({
  average,
  className,
  count,
  i18n: { by, heading, label, rating },
  reviews,
}) => (
  <section className={className} aria-label={label}>
    <h3
      itemProp={count ? "aggregateRating" : undefined}
      itemType={count ? "https://schema.org/AggregateRating" : undefined}
      itemScope={count > 0 || undefined}
    >
      {heading({
        average,
        count,
        mean: renderMean.bind(undefined, average),
        reviews: renderCount.bind(undefined, count),
      })}
      {count > 0 && <meta content="5" itemProp="bestRating" />}
    </h3>
    {reviews.length > 0 && (
      <ul>{reviews.map(render.bind(undefined, by, rating))}</ul>
    )}
  </section>
);
