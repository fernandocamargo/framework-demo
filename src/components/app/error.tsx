import Failure from "./components/failure";

// The page could not show, as an action that failed; it can be tried again.
export default ({
  className,
  i18n: {
    failed: { message, retry, title },
  },
  resetErrorBoundary,
}) => (
  <div className={className}>
    <main>
      <Failure
        message={message}
        title={title}
        onRetry={resetErrorBoundary}
        retryLabel={retry}
      />
    </main>
  </div>
);
