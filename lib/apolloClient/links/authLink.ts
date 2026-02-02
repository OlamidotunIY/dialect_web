import { setContext } from "@apollo/client/link/context";

/**
 * Auth link for HTTP (queries/mutations/uploads)
 * Browser handles cookies automatically with credentials: "include"
 */
export const authLink = setContext(async (_, { headers }) => {
  return {
    headers: {
      ...headers,
    },
  };
});
