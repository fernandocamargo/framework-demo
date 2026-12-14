import Map from "./components/map";
import Pins from "./components/pins";

export default ({ className, i18n: { title } }) => (
  <section className={className} aria-labelledby="helsinki-trams">
    <figure>
      <header>
        <h3 id="helsinki-trams">{title}</h3>
      </header>
      <Pins />
      <Map />
      <figcaption>
        <a href="https://www.hel.fi/en/decision-making/city-maps-and-gis">
          © City of Helsinki, City Survey Services
        </a>
        <span>
          <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>
          {" · "}
          <a href="https://digitransit.fi/en/developers/apis/5-realtime-api/vehicle-positions/high-frequency-positioning/">
            HSL / Digitransit
          </a>
        </span>
      </figcaption>
    </figure>
  </section>
);
