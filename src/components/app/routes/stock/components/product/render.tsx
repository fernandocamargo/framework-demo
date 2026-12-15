export default ({ availability, className, label, stock, title }) => (
  <li
    className={className}
    data-interim-still=""
    itemProp="mentions"
    itemType="https://schema.org/Product"
    itemScope
  >
    <span itemProp="name">{title}</span>
    <div itemProp="offers" itemType="https://schema.org/Offer" itemScope>
      <link href={availability} itemProp="availability" />
      <data itemProp="inventoryLevel" value={stock}>
        {label}
      </data>
    </div>
  </li>
);
