export default ({ className, label, text, value }) => (
  <div className={className}>
    <dt>{label}</dt>
    <dd>
      <data value={value}>{text}</data>
    </dd>
  </div>
);
