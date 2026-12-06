export default ({
  available,
  className,
  command: { available: enabled, keys, label },
  unavailable,
}) => (
  <li className={className} data-available={enabled}>
    <kbd>{keys}</kbd>
    <span>{label}</span>
    <small>{enabled ? available : unavailable}</small>
  </li>
);
