"use client";

import React, { useState } from 'react';
import { WebhookModal } from '@/components/ui/WebhookModal';

export default function IntegrationsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [connectionStatus, setConnectionStatus] = useState<Record<string, string>>({});

  const integrations = [
    { name: 'GitHub', description: 'Sync commits, pull requests, and branches.', status: 'Connected', icon: 'code' },
    { name: 'Linear', description: 'Two-way sync for issues, sprints, and blockers.', status: 'Connected', icon: 'linear_scale' },
    { name: 'Vercel', description: 'Track deployments and environment health.', status: 'Not Connected', icon: 'change_history' },
    { name: 'Stripe', description: 'Sync invoices, payments, and subscription status.', status: 'Not Connected', icon: 'payments' },
    { name: 'Slack', description: 'Route internal notifications and client updates.', status: 'Not Connected', icon: 'forum' },
    { name: 'Notion', description: 'Sync meeting notes and internal knowledge base.', status: 'Not Connected', icon: 'description' },
    { name: 'Make / n8n', description: 'Custom automation workflows and document routing.', status: 'Not Connected', icon: 'mediation' }
  ];

  function statusFor(name: string, fallback: string) {
    return connectionStatus[name] ?? fallback;
  }

  function connect(name: string) {
    setConnectionStatus(prev => ({ ...prev, [name]: 'Connected' }));
    setStatusMessage(`${name} connected in local prototype mode. Add credentials later for live sync.`);
  }

  function disconnect(name: string) {
    setConnectionStatus(prev => ({ ...prev, [name]: 'Not Connected' }));
    setStatusMessage(`${name} disconnected from the local prototype workspace.`);
  }

  return (
    <div className="flex h-full w-full flex-col overflow-y-auto">
      <header className="wos-main-surface z-50 flex h-[60px] w-full shrink-0 items-center border-b border-outline-variant px-6">
        <h1 className="font-bold text-on-surface text-lg">Integrations</h1>
      </header>
      
      <main className="wos-main-surface flex-1 w-full p-8">
        <div className="mx-auto max-w-5xl">
          <div className="mb-8">
          <h2 className="text-2xl font-semibold text-on-surface mb-2">Connected Services</h2>
          <p className="text-sm text-on-surface-variant">Manage connections to external tools. Webhooks provide real-time state sync without browser exposure.</p>
          {statusMessage && (
            <div className="neo-card mt-4 p-3 text-sm text-on-surface-variant">
              {statusMessage}
            </div>
          )}
          </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {integrations.map(integration => (
            <div key={integration.name} className="neo-card p-5 flex flex-col justify-between">
              
              <div>
                <div className="flex justify-between items-start mb-3">
                  <div className="p-2 bg-surface-variant rounded-lg">
                    <span className="material-symbols-outlined text-[24px] text-on-surface">{integration.icon}</span>
                  </div>
                  <span className={`text-[11px] font-medium px-2 py-1 rounded ${
                    statusFor(integration.name, integration.status) === 'Connected' ? 'bg-system-green/20 text-system-green' : 'bg-surface-variant text-on-surface-variant'
                  }`}>
                    {statusFor(integration.name, integration.status)}
                  </span>
                </div>
                
                <h3 className="text-base font-medium text-on-surface mb-1">{integration.name}</h3>
                <p className="text-sm text-on-surface-variant mb-6">{integration.description}</p>
              </div>

              <div className="flex gap-2">
                {statusFor(integration.name, integration.status) === 'Connected' ? (
                  <>
                    <button 
                      onClick={() => setIsModalOpen(true)}
                      className="neo-btn-outline flex-1 py-1.5 text-sm"
                    >
                      Webhooks
                    </button>
                    <button onClick={() => disconnect(integration.name)} className="flex-1 rounded-lg border border-system-red/25 py-1.5 text-sm font-medium text-system-red transition-colors hover:bg-system-red/10">
                      Disconnect
                    </button>
                  </>
                ) : (
                  <button onClick={() => connect(integration.name)} className="neo-btn w-full py-1.5 text-sm">
                    Connect
                  </button>
                )}
              </div>

            </div>
          ))}
          </div>
        </div>

      </main>

      <WebhookModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
