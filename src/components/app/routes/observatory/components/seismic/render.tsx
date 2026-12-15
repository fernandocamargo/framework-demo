import Failure from "@/components/app/components/failure";

import { ARRIVAL_LIMIT, EARTH_IMAGE } from "./constants";
import { describeQuake } from "./helpers/details";
import { list, mark, read } from "./helpers/markers";

export default ({
  className,
  feed: { catalogue, events, satellite, socket },
  handlers,
  handlers: { inspect },
  i18n,
  i18n: {
    atlas,
    capture,
    coordinates,
    depth,
    detail,
    eventCount,
    failed,
    failureMessage,
    feed,
    loading,
    noArrivals,
    origin,
    phase,
    revised,
    satelliteKey,
    station,
    status: { connecting, live, reconnecting },
    title,
  },
  intl: { formatNumber, formatTime, locale },
  state,
  state: {
    context: { arrivals, selected },
  },
}) => {
  if (catalogue !== "ready")
    return (
      <section className={className} aria-labelledby="observatory-title">
        {catalogue === "loading" ? (
          <>
            <header>
              <div>
                <h3 id="observatory-title">{title}</h3>
                <p data-loading-text="">{loading}</p>
              </div>
              <output data-socket={socket}>
                <span data-loading-text={socket === "live" ? undefined : ""}>
                  {{ connecting, live, reconnecting }[socket]}
                </span>
              </output>
            </header>
            <div aria-hidden="true" className="overview">
              <figure className="atlas">
                <figcaption>{atlas}</figcaption>
                <div className="world" data-world-placeholder="" />
              </figure>
              <section aria-labelledby="observatory-feed" className="catalogue">
                <h4 id="observatory-feed">{feed}</h4>
                <ol>
                  <li>
                    <span data-placeholder-bar="" />
                  </li>
                  <li>
                    <span data-placeholder-bar="" />
                  </li>
                  <li>
                    <span data-placeholder-bar="" />
                  </li>
                  <li>
                    <span data-placeholder-bar="" />
                  </li>
                  <li>
                    <span data-placeholder-bar="" />
                  </li>
                  <li>
                    <span data-placeholder-bar="" />
                  </li>
                </ol>
              </section>
            </div>
            <section
              aria-hidden="true"
              aria-labelledby="observatory-event"
              className="details"
            >
              <div>
                <h4 id="observatory-event">{detail}</h4>
                <span data-placeholder-bar="" />
              </div>
              <section aria-labelledby="observatory-arrivals">
                <h4 id="observatory-arrivals">{i18n.arrivals}</h4>
                <span data-placeholder-bar="" />
              </section>
            </section>
          </>
        ) : (
          <>
            <h3 id="observatory-title">{title}</h3>
            <Failure
              message={failureMessage}
              title={failed}
              retryLabel={i18n.retry}
              onRetry={handlers.retry}
            />
          </>
        )}
      </section>
    );

  const clock = (time: number | string) =>
    formatTime(time, {
      hour: "2-digit",
      hour12: false,
      minute: "2-digit",
      second: "2-digit",
      timeZone: "UTC",
    });

  const number = (value: number, digits = 1) =>
    formatNumber(value, { maximumFractionDigits: digits });

  const image = selected && satellite(selected);

  const details =
    selected && describeQuake(selected, { clock, locale, number });

  const picks = arrivals?.slice(0, ARRIVAL_LIMIT) ?? [];

  return (
    <section className={className} aria-labelledby="observatory-title">
      <header>
        <div>
          <h3 id="observatory-title">{title}</h3>
          <p>{eventCount({ count: events.length })}</p>
        </div>
        <output data-socket={socket}>
          <span data-loading-text={socket === "live" ? undefined : ""}>
            {{ connecting, live, reconnecting }[socket]}
          </span>
        </output>
      </header>

      <div className="overview">
        <figure className="atlas">
          <figcaption>{atlas}</figcaption>
          <div className="world">
            <img
              alt=""
              fetchPriority="low"
              height={1024}
              loading="lazy"
              src={EARTH_IMAGE}
              width={2048}
            />
            {!!events.length && (
              <div aria-hidden="true">
                {events.map(mark.bind(undefined, selected?.id))}
              </div>
            )}
          </div>
          <small>
            <a href="https://commons.wikimedia.org/wiki/File:Land_ocean_ice_2048.jpg">
              NASA Blue Marble
            </a>
            {" · "}
            <a href="https://creativecommons.org/licenses/by-sa/3.0/">
              CC BY-SA 3.0
            </a>
            {" · "}
            <a href="https://www.seismicportal.eu/">EMSC · CC BY 4.0</a>
          </small>
        </figure>

        <section aria-labelledby="observatory-feed" className="catalogue">
          <h4 id="observatory-feed">{feed}</h4>
          {!!events.length && (
            <ol>
              {events.map(
                list.bind(undefined, {
                  clock,
                  inspect,
                  locale,
                  number,
                  selected: selected?.id,
                }),
              )}
            </ol>
          )}
        </section>
      </div>

      {details && (
        <section aria-labelledby="observatory-event" className="details">
          <div className="event">
            <h4 id="observatory-event">{detail}</h4>
            <h5>
              <strong className="magnitude">M {details.magnitude}</strong>{" "}
              {details.region}
            </h5>
            <dl>
              <div>
                <dt>{depth}</dt>
                <dd>{details.depth} km</dd>
              </div>
              <div>
                <dt>{coordinates}</dt>
                <dd>{details.coordinates}</dd>
              </div>
              <div>
                <dt>{origin}</dt>
                <dd>
                  <time dateTime={details.origin.date}>
                    {details.origin.clock} UTC
                  </time>
                </dd>
              </div>
              <div>
                <dt>{revised}</dt>
                <dd>
                  <time dateTime={details.revised.date}>
                    {details.revised.clock} UTC
                  </time>
                </dd>
              </div>
            </dl>

            {image ? (
              <img
                alt={capture}
                className="satellite"
                height={380}
                src={image}
                width={800}
              />
            ) : (
              <p className="key">{satelliteKey}</p>
            )}
          </div>

          <section aria-labelledby="observatory-arrivals" className="stations">
            <h4 id="observatory-arrivals">{i18n.arrivals}</h4>
            {(!!picks.length || state.picking) && (
              <table
                aria-busy={state.picking && picks.length === 0}
                aria-labelledby="observatory-arrivals"
              >
                <thead>
                  <tr>
                    <th scope="col">{station}</th>
                    <th scope="col">{phase}</th>
                    <th scope="col">{i18n.time}</th>
                  </tr>
                </thead>
                {!!picks.length && (
                  <tbody>{picks.map(read.bind(undefined, clock))}</tbody>
                )}
                {picks.length === 0 && (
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
                    </tr>
                  </tbody>
                )}
              </table>
            )}
            {picks.length === 0 &&
              (state.picking ? (
                <output>{i18n.picking}</output>
              ) : (
                <p>{noArrivals}</p>
              ))}
          </section>
        </section>
      )}
    </section>
  );
};
