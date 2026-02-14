'use client';

import { SessionProvider } from "next-auth/react";
import { NamespaceProvider } from "./context/NamespaceContext";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <NamespaceProvider>
        {children}
      </NamespaceProvider>
    </SessionProvider>
  );
} 