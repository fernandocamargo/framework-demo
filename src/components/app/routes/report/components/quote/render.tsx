export default ({
  change: { text: changeText, value: changeValue },
  className,
  code,
  high: { text: highText, value: highValue },
  low: { text: lowText, value: lowValue },
  name,
  range,
  rate: { text: rateText, value: rateValue },
}) => (
  <tr className={className}>
    <th scope="row">
      {code}
      <span className="currency-name">{name}</span>
    </th>
    <td>
      <data value={rateValue}>{rateText}</data>
      {highValue > lowValue && (
        <meter
          aria-label={range}
          max={highValue}
          min={lowValue}
          value={rateValue}
        />
      )}
    </td>
    <td>
      <data value={changeValue}>{changeText}</data>
    </td>
    <td>
      <data value={lowValue}>{lowText}</data>
    </td>
    <td>
      <data value={highValue}>{highText}</data>
    </td>
  </tr>
);
