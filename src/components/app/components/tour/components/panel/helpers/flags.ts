export const serve = async () => {
  const { serve } = await import("@/services/flags/helpers/configuration");

  return serve("stockCount", "everyone");
};
