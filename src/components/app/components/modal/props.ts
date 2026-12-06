// React Compiler may memoize handler factories. Read route context in the props hook.
export default ({
  children,
  label,
  labelledBy,
  onDismiss,
  pathname,
  role,
  routes: {
    navigate,
    searchParams: [parameters],
  },
}) => ({
  children,
  label,
  labelledBy,
  navigate,
  onDismiss,
  parameters,
  pathname,
  role,
});
