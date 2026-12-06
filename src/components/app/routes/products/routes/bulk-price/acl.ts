export default ({
  acl: {
    grants: { prices },
  },
}) => prices.includes("update");
