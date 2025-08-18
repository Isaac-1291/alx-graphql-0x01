// alx-rick-and-morty-app/graphql/apolloClient.ts
import { ApolloClient, InMemoryCache } from "@apollo/client";

const client = new ApolloClient({
  uri: "https://rickandmortyapi.com/graphql", // Rick & Morty GraphQL API endpoint
  cache: new InMemoryCache(),
});

export default client;