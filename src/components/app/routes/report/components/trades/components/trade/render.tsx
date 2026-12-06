export default ({
  buy,
  className,
  intl: { formatNumber, formatTime },
  price,
  quantity,
  sell,
  side,
  time,
}) => (
  <tr className={className}>
    <td>
      <time dateTime={time}>
        {formatTime(Date.parse(time), {
          timeStyle: "medium",
          timeZone: "UTC",
        })}
      </time>
    </td>
    <td>{side === "buy" ? buy : sell}</td>
    <td>
      <data value={price}>
        {formatNumber(price, {
          currency: "USD",
          style: "currency",
        })}
      </data>
    </td>
    <td>
      <data value={quantity}>
        {formatNumber(quantity, {
          maximumFractionDigits: 8,
        })}
      </data>
    </td>
  </tr>
);
