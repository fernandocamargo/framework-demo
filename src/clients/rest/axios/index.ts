import axios from "axios";

export default ({
  environment: { POSTS_URL },
  session: {
    settings: {
      i18n: { locale },
    },
  },
}) =>
  axios.create({
    baseURL: POSTS_URL,
    headers: { "Accept-Language": locale },
  });
