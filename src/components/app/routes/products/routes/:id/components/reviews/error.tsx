import Failure from "@/components/app/components/failure";

export default ({
  className,
  i18n: {
    failed: { message, retry, title },
    label,
  },
  resetErrorBoundary,
}) => (
  <section className={className} aria-label={label}>
    <Failure
      message={message}
      title={title}
      onRetry={resetErrorBoundary}
      retryLabel={retry}
    />
  </section>
);
