import { request } from "./helpers";

export default ({
  environment: { EXCHANGE_RATES_URL },
  session: {
    settings: {
      i18n: { locale },
    },
  },
}) =>
  request.bind(undefined, {
    base: EXCHANGE_RATES_URL,
    headers: { "Accept-Language": locale },
  });
