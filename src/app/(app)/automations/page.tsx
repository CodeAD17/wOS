"use client";

import React from 'react';
import { EmptyState } from '@/components/ui/EmptyState';

export default function AutomationsPage() {
  const [created, setCreated] = React.useState(false);

  return (
    <div className="flex h-full w-full flex-col">
      <header className="wos-main-surface z-50 flex h-[60px] w-full shrink-0 items-center border-b border-outline-variant px-6">
        <h1 className="font-bold text-on-surface text-lg">Automations</h1>
      </header>
      <main className="wos-main-surface flex flex-1">
        <EmptyState 
          icon="smart_toy"
          title="Workflow Automations"
          description={created ? "Prototype workflow created: when a decision is approved, notify the internal delivery channel." : "Build triggers and actions to connect wOS with external systems or automate internal alerts."}
          actionLabel="Create Workflow"
          onAction={() => setCreated(true)}
        />
      </main>
    </div>
  );
}
