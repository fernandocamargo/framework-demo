export default ({ className, message, onRetry, retryLabel, title }) => (
  <div
    className={className}
    itemType="https://schema.org/Action"
    role="alert"
    itemScope
  >
    <link
      href="https://schema.org/FailedActionStatus"
      itemProp="actionStatus"
    />
    <h3>{title}</h3>
    <p itemProp="error">{message}</p>
    <menu>
      <li>
        <button className="react-aria-Button" onClick={onRetry} type="button">
          {retryLabel}
        </button>
      </li>
    </menu>
  </div>
);
