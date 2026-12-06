import Failure from "@/components/app/components/failure";

// The data section can retry a failed read or chunk load.
export default ({
  className,
  error,
  i18n: {
    failed: { load, message, retry },
    title,
  },
  part,
  resetErrorBoundary,
}) => (
  <section className={className}>
    <h3>{title}</h3>
    <Failure
      message={
        part === undefined || part === "read"
          ? message({ message: error.message })
          : load({ message: error.message })
      }
      onRetry={resetErrorBoundary}
      retryLabel={retry}
    />
  </section>
);
