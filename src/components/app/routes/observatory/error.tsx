import Failure from "@/components/app/components/failure";

export default ({
  className,
  i18n: { failed, message, retry, title },
  resetErrorBoundary,
}) => (
  <section className={className}>
    <h2>{title}</h2>
    <Failure
      message={message}
      onRetry={resetErrorBoundary}
      retryLabel={retry}
      title={failed}
    />
  </section>
);
