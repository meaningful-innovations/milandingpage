'use client';

import { NamespaceProvider } from "./context/NamespaceContext";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <NamespaceProvider>
      {children}
    </NamespaceProvider>
  );
} 