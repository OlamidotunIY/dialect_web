"use client";

import { Toaster } from "sonner";
import { client } from "@/lib/apolloClient";
import { ApolloProvider } from "@apollo/client/react";

interface ProvidersProps {
  children: React.ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  return (
    <ApolloProvider client={client}>
      {children}
      <Toaster />
    </ApolloProvider>
  );
}
