export const LOCALES = Object.values(
  import.meta.glob<readonly string[]>(
    "/src/store/slices/settings/i18n/locale/options.ts",
    { eager: true, import: "default" },
  ),
).flat();

export const SKINS = Object.values(
  import.meta.glob<readonly string[]>(
    "/src/store/slices/settings/style/skin/options.ts",
    { eager: true, import: "default" },
  ),
).flat();

export const ROOT_CLASS = "components/root";
