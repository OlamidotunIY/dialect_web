import { Observable } from "@apollo/client";
import { ErrorLink } from "@apollo/client/link/error";
import { toast } from "sonner";

import { HTTP_URL } from "../env";
import { wsClient } from "./wsLink";

/**
 * Refresh token via fetch (NO circular dependency on ApolloClient)
 * Adjust the mutation name if yours differs.
 *
 * Assumption: better-auth refresh updates cookies, not Bearer tokens.
 */
async function refreshSessionViaFetch(): Promise<boolean> {
  try {
    const headers: HeadersInit = {
      "content-type": "application/json",
    };

    // User requested "normal cookies".
    // Browser 'fetch' with credentials: 'include' handles standard cookie transmission automatically.
    // Explicitly setting 'cookie' header is blocked by browsers ("Refused to set unsafe header").
    // We rely on credentials: 'include'.

    const res = await fetch(HTTP_URL, {
      method: "POST",
      headers,
      credentials: "include",
      body: JSON.stringify({
        query: `
          mutation RefreshToken {
            refreshToken
          }
        `,
      }),
    });

    if (!res.ok) return false;

    // If your server returns JSON errors, you can inspect them:
    // const json = await res.json();

    return true;
  } catch (e) {
    return false;
  }
}

/**
 * Error link with retry-on-UNAUTHENTICATED
 */
let retryCount = 0;
const maxRetry = 3;

export const errorLink = new ErrorLink(({ error, operation, forward }) => {
  const operationName = operation.operationName || "Unknown Operation";

  if (error?.graphQLErrors?.length) {
    for (const err of error.graphQLErrors) {
      const message = err.message;
      const code = err.extensions?.code;

      console.error(
        `[GraphQL error]: Message: ${message}, Operation: ${operationName}`,
      );

      if (code === "UNAUTHENTICATED") {
        if (retryCount >= maxRetry) {
          console.warn(
            `Max retry reached for ${operationName}. Redirecting to login.`,
          );
          toast.error("Session expired. Please login again.");
          return;
        }

        retryCount++;

        return new Observable((observer) => {
          refreshSessionViaFetch()
            .then((ok) => {
              if (!ok) {
                throw new Error("Session refresh failed");
              }

              /**
               * IMPORTANT:
               * - force WS reconnect so subscriptions use the new session
               */
              const oldHeaders = operation.getContext().headers || {};

              // Update headers with new cookies (if environment allows access)
              const newHeaders = { ...oldHeaders };
              if (typeof window !== "undefined") {
                newHeaders.cookie = document.cookie;
              }

              operation.setContext({
                headers: newHeaders,
              });

              // Force WS reconnect so new connectionParams are used
              // (wsLink uses document.cookie, so it will pick up new cookies)
              // @ts-ignore
              wsClient.dispose();

              forward(operation).subscribe({
                next: observer.next.bind(observer),
                error: observer.error.bind(observer),
                complete: observer.complete.bind(observer),
              });
            })
            .catch((refreshError) => {
              console.error(
                `[Auth error]: Refresh failed for ${operationName}`,
                refreshError,
              );
              observer.error(refreshError);
            });
        });
      }

      toast.error(message || "An unexpected error occurred");
    }
  }

  if (networkError) {
    console.error(
      `[Network error]: ${String(networkError)} (Operation: ${operationName})`,
    );
    toast.error("Network error. Please check your connection.");
  }
});
