import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client'

// Dirección de GraphQL; MSW responde aquí (los handlers usan esta misma)
export const urlGraphql = `${import.meta.env.BASE_URL}graphql`

// Cliente de GraphQL
// Se usa HttpLink en vez de la opción "uri" porque Apollo 3.14 la marca como obsoleta
export const apolloClient = new ApolloClient({
  link: new HttpLink({ uri: urlGraphql }),
  cache: new InMemoryCache(),
})
