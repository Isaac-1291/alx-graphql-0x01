// alx-rick-and-morty-app/graphql/queries.ts
import { gql } from "@apollo/client";

// Example query: Fetch characters (paginated)
export const GET_CHARACTERS = gql`
  query GetCharacters($page: Int) {
    characters(page: $page) {
      results {
        id
        name
        status
        species
        image
      }
    }
  }
`;