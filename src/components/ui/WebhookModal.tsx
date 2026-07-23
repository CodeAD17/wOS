import React from 'react';

interface WebhookModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function WebhookModal({ isOpen, onClose }: WebhookModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-surface/80 backdrop-blur-sm z-50 flex items-center justify-center">
      <div className="bg-surface-container border border-outline-variant rounded-xl shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        <div className="px-6 py-4 border-b border-outline-variant flex justify-between items-center">
          <h2 className="text-lg font-semibold text-on-surface">Configure Webhook</h2>
          <button 
            onClick={onClose}
            className="text-on-surface-variant hover:text-on-surface transition-colors"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-on-surface mb-2">Endpoint URL</label>
            <input 
              type="text" 
              className="w-full bg-surface border border-outline-variant rounded-md px-3 py-2 text-sm text-on-surface focus:outline-none focus:border-primary" 
              defaultValue="https://api.webovens.com/webhooks/incoming/linear"
              readOnly
            />
            <p className="text-xs text-on-surface-variant mt-1.5">Paste this URL into your provider&apos;s webhook configuration.</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-on-surface mb-2">Signing Secret</label>
            <div className="flex gap-2">
              <input 
                type="password" 
                className="flex-1 bg-surface border border-outline-variant rounded-md px-3 py-2 text-sm text-on-surface focus:outline-none focus:border-primary font-mono" 
                defaultValue="whsec_8f9a2b4c6d8e0f1a3b5c7d9e1f3a5b7d9"
                readOnly
              />
              <button className="px-3 py-2 bg-surface-variant border border-outline-variant rounded-md text-sm font-medium text-on-surface hover:bg-outline-variant transition-colors">
                Copy
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-on-surface mb-2">Events to Sync</label>
            <div className="space-y-2 bg-surface border border-outline-variant rounded-md p-3 max-h-32 overflow-y-auto">
              {['Issue Created', 'Issue Updated', 'Issue Completed', 'Sprint Started', 'Sprint Ended'].map((event, i) => (
                <label key={i} className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="border-outline-variant rounded text-primary bg-surface-variant" defaultChecked />
                  <span className="text-sm text-on-surface">{event}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="px-6 py-4 border-t border-outline-variant bg-surface flex justify-end gap-3">
          <button 
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-on-surface hover:bg-surface-variant rounded-md transition-colors"
          >
            Cancel
          </button>
          <button 
            onClick={onClose}
            className="px-4 py-2 bg-primary text-on-primary text-sm font-medium rounded-md hover:bg-primary/90 transition-colors"
          >
            Save Configuration
          </button>
        </div>

      </div>
    </div>
  );
}
