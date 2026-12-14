// React Compiler may memoize handler factories. Read route context in the props hook.
export default ({
  children,
  fillOnMobile,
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
  fillOnMobile,
  label,
  labelledBy,
  navigate,
  onDismiss,
  parameters,
  pathname,
  role,
});
