export default ({ className, label, text, value }) => (
  <div className={className} data-interim-still="">
    <dt>{label}</dt>
    <dd>
      <data value={value}>{text}</data>
    </dd>
  </div>
);
