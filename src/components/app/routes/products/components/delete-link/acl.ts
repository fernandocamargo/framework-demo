export default ({
  acl: {
    grants: { products },
    role,
  },
  flags: { deletions },
}) => deletions && (role === "guest" || products.includes("delete"));
