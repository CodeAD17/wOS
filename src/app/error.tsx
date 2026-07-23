"use client";

import React, { useEffect } from 'react';
import { EmptyState } from '../components/ui/EmptyState';

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Application Error:', error);
  }, [error]);

  return (
    <div className="flex h-full w-full flex-col">
      <main className="flex-1 bg-surface-container flex">
        <EmptyState 
          icon="error"
          title="Something went wrong"
          description={error.message || "An unexpected error occurred while loading this page."}
          actionLabel="Try Again"
          onAction={reset}
        />
      </main>
    </div>
  );
}
