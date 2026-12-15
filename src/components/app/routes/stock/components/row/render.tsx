import { Link } from "react-router";

export default ({
  className,
  highPrice: { text: highText, value: high },
  href,
  lowPrice: { text: lowText, value: low },
  meter: { max, value: level },
  name,
  offers: { text: offersText, value: count },
  units: { text: unitsText, value: units },
  value,
}) => (
  <tr
    className={className}
    data-interim-still=""
    itemProp="mentions"
    itemType="https://schema.org/AggregateOffer"
    itemScope
  >
    <th scope="row">
      <Link aria-label={name} className="react-aria-Link" to={href}>
        <span itemProp="category">{name}</span>
      </Link>
    </th>
    <td>
      <data itemProp="offerCount" value={count}>
        {offersText}
      </data>
    </td>
    <td>
      <span>
        <data itemProp="inventoryLevel" value={units}>
          {unitsText}
        </data>{" "}
        <meter max={max} aria-label={name} min={0} value={level}>
          {unitsText}
        </meter>
      </span>
    </td>
    <td>{value}</td>
    <td>
      <data itemProp="lowPrice" value={low}>
        {lowText}
      </data>
      {" – "}
      <data itemProp="highPrice" value={high}>
        {highText}
      </data>
    </td>
  </tr>
);
