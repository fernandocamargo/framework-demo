import { render } from "./helpers/markers";

export default ({ className, feed: trams, i18n: { count, waiting } }) => (
  <>
    <output aria-busy={trams.length === 0} className={className}>
      {trams.length ? count({ count: trams.length }) : waiting}
    </output>
    {!!trams.length && (
      <div className={className} aria-hidden="true">
        {trams.map(render)}
      </div>
    )}
  </>
);
