import { ApolloClient, HttpLink, InMemoryCache } from "@apollo/client";

export default ({
  environment: { COUNTRIES_URL },
  session: {
    settings: {
      i18n: { locale },
    },
  },
}) =>
  new ApolloClient({
    cache: new InMemoryCache(),
    link: new HttpLink({
      headers: { "Accept-Language": locale },
      uri: COUNTRIES_URL,
    }),
  });
