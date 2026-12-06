import Failure from "./components/failure";

// The page could not show, as an action that failed; it can be tried again.
export default ({
  className,
  error,
  i18n: {
    failed: { message, retry },
  },
  resetErrorBoundary,
}) => (
  <div className={className}>
    <main>
      <Failure
        message={message({ message: error.message })}
        onRetry={resetErrorBoundary}
        retryLabel={retry}
      />
    </main>
  </div>
);
