import { render } from "./helpers/markers";

export default ({ className, feed: trams, i18n: { count, waiting } }) => (
  <>
    <p className={`status ${className}`}>
      {trams.length ? count({ count: trams.length }) : waiting}
    </p>
    {!!trams.length && (
      <div aria-hidden="true" className={`markers ${className}`}>
        {trams.map(render)}
      </div>
    )}
  </>
);
