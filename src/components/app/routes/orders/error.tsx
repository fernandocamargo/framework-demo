import Failure from "@/components/app/components/failure";

export default ({
  className,
  i18n: {
    failed: { message, retry, title: statement },
    title,
  },
  resetErrorBoundary,
}) => (
  <section className={className}>
    <header>
      <h2>{title}</h2>
    </header>
    <Failure
      message={message}
      onRetry={resetErrorBoundary}
      retryLabel={retry}
      title={statement}
    />
  </section>
);
