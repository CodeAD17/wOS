"use client";

import React from 'react';

interface EmptyStateProps {
  icon: string;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({ icon, title, description, actionLabel, onAction }: EmptyStateProps) {
  return (
    <div className="flex-1 h-full flex flex-col items-center justify-center p-8 text-center select-none">
      <div className="codex-panel flex w-16 h-16 rounded-2xl items-center justify-center mb-6">
        <span className="material-symbols-outlined text-[32px] text-primary">{icon}</span>
      </div>
      <h2 className="text-xl font-semibold text-on-surface mb-2">{title}</h2>
      <p className="text-sm text-on-surface-variant max-w-md mb-8">{description}</p>
      
      {actionLabel && (
        <button 
          onClick={onAction}
          className="neo-btn"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
