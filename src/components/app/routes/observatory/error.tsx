import Failure from "@/components/app/components/failure";

export default ({
  className,
  error: { message },
  i18n: { failed, retry, title },
  resetErrorBoundary,
}) => (
  <section className={className}>
    <h2>{title}</h2>
    <Failure
      message={failed({ message })}
      onRetry={resetErrorBoundary}
      retryLabel={retry}
    />
  </section>
);
