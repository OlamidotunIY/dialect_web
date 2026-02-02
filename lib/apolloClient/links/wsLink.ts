import { GraphQLWsLink } from "@apollo/client/link/subscriptions";
import { createClient } from "graphql-ws";

import { WS_URL } from "../env";

const formatWsCloseEvent = (event: unknown) => {
  if (!event || typeof event !== "object") {
    return { event };
  }

  const value = event as {
    code?: unknown;
    reason?: unknown;
    wasClean?: unknown;
    type?: unknown;
  };

  return {
    code: value.code,
    reason: value.reason,
    wasClean: value.wasClean,
    type: value.type,
  };
};

const formatWsErrorEvent = (event: unknown) => {
  if (event instanceof Error) {
    return {
      message: event.message,
      name: event.name,
    };
  }

  if (!event || typeof event !== "object") {
    return { event };
  }

  const value = event as { message?: unknown; type?: unknown };

  return {
    message: value.message,
    type: value.type,
  };
};

/**
 * graphql-ws client (keep reference so we can reconnect)
 */
let activeSocket: WebSocket | undefined;
let pongTimeout: ReturnType<typeof setTimeout> | undefined;

export const wsClient = createClient({
  url: WS_URL,
  connectionParams: async () => {
    if (typeof window !== "undefined") {
      return { cookie: document.cookie };
    }
    return {};
  },

  keepAlive: 15000,

  // Retry forever, but make retry decisions explicit:
  retryAttempts: Infinity,
  shouldRetry: () => true, // consider also checking event types/codes if you want to stop on auth failures

  on: {
    connected: (socket) => {
      activeSocket = socket as unknown as WebSocket;
      console.log("GraphQL WS Connected");
    },

    ping: (received) => {
      // received === false means "we just sent a ping"
      if (!received) {
        clearTimeout(pongTimeout);
        pongTimeout = setTimeout(() => {
          if (activeSocket?.readyState === WebSocket.OPEN) {
            activeSocket.close(4408, "Request Timeout"); // triggers retry loop
          }
        }, 5000);
      }
    },

    pong: (received) => {
      if (received) clearTimeout(pongTimeout);
    },

    closed: (event) => console.log("GraphQL WS Closed", event),
    error: (event) => console.error("GraphQL WS Error", event),
  },
});

export const wsLink = new GraphQLWsLink(wsClient);
