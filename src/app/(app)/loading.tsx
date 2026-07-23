"use client";

import React from 'react';

export default function Loading() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-surface-container">
      <div className="flex flex-col items-center gap-4">
        <span className="material-symbols-outlined text-[32px] text-primary animate-spin">refresh</span>
        <div className="text-sm font-tech text-on-surface-variant tracking-wider uppercase">Loading Workspace</div>
      </div>
    </div>
  );
}
