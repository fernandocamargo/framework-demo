export default ({
  routes: {
    data: { categories, priceChange },
    location: { search },
    navigate,
  },
}) => ({ categories, navigate, priceChange, query: search });
