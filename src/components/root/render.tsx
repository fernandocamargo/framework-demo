import { I18nProvider } from "react-aria-components";

import App from "@/components/app";

import Toasts from "./components/toasts";

export default ({
  className,
  session: {
    settings: {
      i18n: { locale },
      style: { mode },
    },
  },
}) => (
  <I18nProvider locale={locale}>
    <div className={className} data-mode={mode}>
      <App />
      <Toasts />
    </div>
  </I18nProvider>
);
