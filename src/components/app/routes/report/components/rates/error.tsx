import Failure from "@/components/app/components/failure";

// The data section can retry a failed read or chunk load.
export default ({
  className,
  i18n: {
    failed: { load, message, retry, title: statement },
    title,
  },
  part,
  resetErrorBoundary,
}) => (
  <section className={className}>
    <h3>{title}</h3>
    <Failure
      title={part === undefined || part === "read" ? statement : load}
      message={message}
      onRetry={resetErrorBoundary}
      retryLabel={retry}
    />
  </section>
);
