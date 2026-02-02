import { ApolloLink } from "@apollo/client";

import { useGlobalApolloLoading } from "@/lib/globalApolloLoading";

/**
 * Loading link (your existing logic)
 */
export const createLoadingLink = () =>
  new ApolloLink((operation, forward) => {
    const includedOperations = new Set([
      "createPasscode",
      "VerifyPasscode",
      "VerifyBiometric",
      "updateUser",
    ]);

    const operationName = operation.operationName;
    const shouldTrack = includedOperations.has(operationName);

    if (shouldTrack) {
      const { increment, decrement } = useGlobalApolloLoading.getState();
      increment();

      return forward(operation).map((response) => {
        decrement();
        return response;
      });
    }

    return forward(operation);
  });
