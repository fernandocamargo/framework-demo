import Failure from "@/components/app/components/failure";

export default ({
  className,
  error,
  i18n: {
    failed: { message, retry },
    title,
  },
  resetErrorBoundary,
}) => (
  <section className={className}>
    <header>
      <h2>{title}</h2>
    </header>
    <Failure
      message={message({ message: error.message })}
      onRetry={resetErrorBoundary}
      retryLabel={retry}
    />
  </section>
);
