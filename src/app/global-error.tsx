"use client";

import React, { useEffect } from 'react';
import { EmptyState } from '../components/ui/EmptyState';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Global Application Error:', error);
  }, [error]);

  return (
    <html lang="en" className="h-full antialiased dark">
      <body className="min-h-full flex flex-col bg-surface text-on-surface font-body antialiased">
        <div className="flex h-screen w-full flex-col">
          <header className="border-b border-outline-variant h-[56px] w-full bg-surface z-50 flex items-center px-6 shrink-0">
            <h1 className="font-bold text-on-surface text-lg">System Error</h1>
          </header>
          <main className="flex-1 bg-surface-container flex">
            <EmptyState 
              icon="error"
              title="A critical error occurred"
              description={error.message || "The application encountered an unexpected failure."}
              actionLabel="Restart Session"
              onAction={reset}
            />
          </main>
        </div>
      </body>
    </html>
  );
}
