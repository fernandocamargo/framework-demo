import { Link } from "react-router";

export default ({
  acl: { allowed },
  className,
  i18n: { label },
  id,
  query = "",
  title,
}) =>
  allowed ? (
    <Link
      className={className}
      to={{ pathname: `/products/${id}/delete`, search: query }}
    >
      {label({ title })}
    </Link>
  ) : null;
