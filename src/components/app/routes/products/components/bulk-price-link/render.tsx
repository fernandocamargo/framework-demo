import { Link } from "react-router";

export default ({ acl: { allowed }, className, i18n: { title }, query }) =>
  allowed ? (
    <Link
      className={className}
      to={{ pathname: "/products/bulk-price", search: query }}
      preventScrollReset
    >
      {title}
    </Link>
  ) : null;
