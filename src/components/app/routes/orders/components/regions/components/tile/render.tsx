import { Link } from "react-router";

export default ({
  className,
  code,
  current,
  href,
  label,
  lat,
  lng,
  max,
  name,
  orders,
}) => (
  <li className={className} itemType="https://schema.org/Observation" itemScope>
    <Link
      aria-current={current ? "true" : undefined}
      aria-label={label}
      to={href}
    >
      <span
        itemProp="observationAbout"
        itemType="https://schema.org/State"
        itemScope
      >
        <abbr itemProp="alternateName" title={name}>
          {code}
        </abbr>
        <meta content={name} itemProp="name" />
        {lat !== null && lng !== null && (
          <span
            itemProp="geo"
            itemType="https://schema.org/GeoCoordinates"
            itemScope
          >
            <meta content={String(lat)} itemProp="latitude" />
            <meta content={String(lng)} itemProp="longitude" />
          </span>
        )}
      </span>
      <data itemProp="value" value={orders}>
        {orders}
      </data>
      <meter
        max={max}
        aria-label={label}
        high={(2 * max) / 3}
        low={max / 3}
        min={0}
        optimum={max}
        value={orders}
      />
    </Link>
  </li>
);
