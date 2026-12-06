import Failure from "@/components/app/components/failure";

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
    <Failure
      message={message({ message: reason })}
      onRetry={resetErrorBoundary}
      retryLabel={retry}
    />
  </section>
);
