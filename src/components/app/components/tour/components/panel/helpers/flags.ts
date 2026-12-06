export const serve = async () => {
  const { serve } = await import("@/clients/flags/configuration");

  return serve("stockCount", "everyone");
};
