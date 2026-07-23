"use client";

import React from 'react';
import { EmptyState } from '@/components/ui/EmptyState';

export default function SettingsPage() {
  const [saved, setSaved] = React.useState(false);

  return (
    <div className="flex h-full w-full flex-col">
      <header className="wos-main-surface z-50 flex h-[60px] w-full shrink-0 items-center border-b border-outline-variant px-6">
        <h1 className="font-bold text-on-surface text-lg">Workspace Settings</h1>
      </header>
      <main className="wos-main-surface flex flex-1">
        <EmptyState 
          icon="settings"
          title="Configuration"
          description={saved ? "Workspace prototype settings saved locally for this session." : "Manage workspace members, billing, security settings, and agency branding."}
          actionLabel="Save Prototype Settings"
          onAction={() => setSaved(true)}
        />
      </main>
    </div>
  );
}
