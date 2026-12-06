import { Button } from "react-aria-components";

export default ({
  className,
  error: { message: reason },
  i18n: {
    failed: { message, retry },
    label,
  },
  resetErrorBoundary,
}) => (
  <section className={className} aria-label={label}>
    <div itemType="https://schema.org/ReadAction" role="alert" itemScope>
      <link
        href="https://schema.org/FailedActionStatus"
        itemProp="actionStatus"
      />
      <p itemProp="error">{message({ message: reason })}</p>
      <menu>
        <li>
          <Button onPress={resetErrorBoundary}>{retry}</Button>
        </li>
      </menu>
    </div>
  </section>
);
