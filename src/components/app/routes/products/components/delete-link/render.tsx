import { Link } from "react-router";

export default ({
  acl: { allowed },
  className,
  i18n: { label, remove },
  id,
  query = "",
  title,
}) =>
  allowed ? (
    <Link
      aria-label={label({ title })}
      className={className}
      to={{ pathname: `/products/${id}/delete`, search: query }}
      preventScrollReset
    >
      {remove}
    </Link>
  ) : null;
