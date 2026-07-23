"use client";

import React from 'react';

export default function AirlockPage() {
  const [message, setMessage] = React.useState<string | null>(null);
  const [depositChecked, setDepositChecked] = React.useState(false);

  return (
    <div className="flex h-full w-full bg-transparent overflow-y-auto">
      <div className="max-w-5xl w-full mx-auto p-8 md:p-12">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div>
            <h1 className="text-[40px] md:text-[56px] font-bold tracking-tighter text-white mb-2 leading-none">Client Airlock</h1>
            <p className="text-[14px] font-mono tracking-widest uppercase text-white/40">Onboarding & Asset Collection</p>
          </div>
          <button onClick={() => setMessage('Client invite link generated for prototype mode. Production email delivery comes with auth/payment setup.')} className="px-5 py-3 bg-white text-black text-[14px] font-semibold rounded-2xl hover:bg-white/90 hover:scale-[0.98] transition-all flex items-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.1)]">
            <span className="material-symbols-outlined text-[18px]">mail</span>
            Send Invite Link
          </button>
        </div>
        
        {message && (
          <div className="mb-10 rounded-2xl border border-white/10 apple-glass p-4 text-[13px] text-white/80 shadow-2xl flex items-center gap-3">
            <span className="material-symbols-outlined text-[18px] text-emerald-400">info</span>
            {message}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          <div className="apple-glass rounded-[2rem] p-8 col-span-1 md:col-span-2 flex flex-col md:flex-row items-start md:items-center justify-between shadow-2xl relative overflow-hidden group border border-white/10">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(16,185,129,0.05),transparent_70%)]" />
            <div className="relative z-10 w-full">
              <div className="text-[10px] text-white/40 font-mono uppercase tracking-[0.2em] mb-4">Kickoff Readiness</div>
              <div className="text-[48px] font-bold text-white tracking-tighter mb-4 flex items-baseline gap-2">
                85<span className="text-[20px] text-white/30 font-medium">/100</span>
              </div>
              <div className="w-full md:w-3/4">
                <div className="w-full bg-black/40 rounded-full h-[6px] mb-3 overflow-hidden border border-white/5 shadow-inner">
                  <div className="bg-emerald-400 h-full rounded-full shadow-[0_0_15px_rgba(16,185,129,0.5)]" style={{ width: '85%' }}></div>
                </div>
                <div className="text-[12px] text-emerald-400/80 font-medium tracking-wide">Ready for Development Kickoff</div>
              </div>
            </div>
          </div>
          
          <div className="apple-glass rounded-[2rem] p-8 flex flex-col justify-center items-start shadow-2xl border border-white/10 relative overflow-hidden">
            <div className="text-[10px] text-white/40 font-mono uppercase tracking-[0.2em] mb-6">Access Level</div>
            <div className="text-[18px] font-semibold text-white flex items-center gap-3 mb-2 tracking-tight">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.6)]"></span> Client Joined
            </div>
            <div className="text-[13px] text-white/50 font-light">Last active: 2 hours ago</div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          <div className="apple-glass rounded-[2rem] p-8 shadow-2xl border border-white/10">
            <h3 className="text-[12px] text-white/40 font-mono uppercase tracking-[0.2em] mb-6">Onboarding Checklist</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-5 p-4 bg-black/20 rounded-2xl border border-white/5 shadow-inner">
                <span className="material-symbols-outlined text-[24px] text-emerald-400/80 mt-1">check_circle</span>
                <div>
                  <div className="text-[15px] font-medium text-white tracking-tight">Discovery Questionnaire</div>
                  <div className="text-[12px] text-white/40 mt-1 font-light">Completed on Jul 8, 2026</div>
                </div>
              </li>
              <li className="flex items-start gap-5 p-4 bg-black/20 rounded-2xl border border-white/5 shadow-inner">
                <span className="material-symbols-outlined text-[24px] text-emerald-400/80 mt-1">check_circle</span>
                <div>
                  <div className="text-[15px] font-medium text-white tracking-tight">Proposal Approval</div>
                  <div className="text-[12px] text-white/40 mt-1 font-light">Signed by John Doe</div>
                </div>
              </li>
              <li className="flex items-start gap-5 p-4 bg-black/20 rounded-2xl border border-white/5 hover:bg-white/[0.02] transition-colors shadow-inner">
                <button onClick={() => setDepositChecked(prev => !prev)} className="mt-1">
                  <span className={`material-symbols-outlined text-[24px] transition-colors ${depositChecked ? 'text-emerald-400/80 drop-shadow-[0_0_8px_rgba(16,185,129,0.4)]' : 'text-white/20 hover:text-white/60'}`}>{depositChecked ? 'check_circle' : 'radio_button_unchecked'}</span>
                </button>
                <div>
                  <div className="text-[15px] font-medium text-white tracking-tight">Initial Deposit Payment</div>
                  <div className="text-[12px] text-white/40 mt-1 font-light">{depositChecked ? 'Marked complete in prototype mode' : 'Invoice Sent via Stripe'}</div>
                </div>
              </li>
            </ul>
          </div>

          <div className="apple-glass rounded-[2rem] p-8 shadow-2xl border border-white/10">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-[12px] text-white/40 font-mono uppercase tracking-[0.2em]">Asset Collection</h3>
              <button onClick={() => setMessage('Asset request queued locally. Hook this to email/Slack in the integration phase.')} className="text-[12px] text-white/60 hover:text-white font-medium bg-white/5 px-3 py-1.5 rounded-lg transition-colors border border-white/10">Request Asset</button>
            </div>
            
            <ul className="space-y-4">
              <li className="p-5 bg-white/[0.02] rounded-2xl border border-white/5 flex justify-between items-center hover:bg-white/[0.04] transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-black/40 border border-white/5 flex items-center justify-center shadow-inner">
                    <span className="material-symbols-outlined text-[20px] text-white/70">image</span>
                  </div>
                  <div>
                    <div className="text-[15px] font-medium text-white tracking-tight">Brand Guidelines & Logos</div>
                    <div className="text-[11px] font-mono tracking-widest text-emerald-400/80 uppercase mt-1">Uploaded</div>
                  </div>
                </div>
                <button onClick={() => setMessage('Downloaded asset placeholder. Real file storage is still a future phase.')} className="text-white/40 hover:text-white transition-colors w-8 h-8 flex items-center justify-center rounded-full bg-white/5 border border-white/10"><span className="material-symbols-outlined text-[16px]">download</span></button>
              </li>
              <li className="p-5 bg-transparent border border-white/10 rounded-2xl border-dashed flex justify-between items-center bg-black/20">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-black/40 border border-white/5 flex items-center justify-center shadow-inner">
                    <span className="material-symbols-outlined text-[20px] text-amber-400/80">key</span>
                  </div>
                  <div>
                    <div className="text-[15px] font-medium text-white/80 tracking-tight">AWS IAM Credentials</div>
                    <div className="text-[11px] font-mono tracking-widest text-amber-400/80 uppercase mt-1">Pending</div>
                  </div>
                </div>
                <button onClick={() => setMessage('Reminder created locally for AWS IAM Credentials.')} className="px-4 py-2 bg-white/5 border border-white/10 text-white/60 text-[12px] font-medium rounded-xl hover:bg-white/10 hover:text-white transition-colors shadow-sm">Remind</button>
              </li>
            </ul>
          </div>
          
        </div>

      </div>
    </div>
  );
}
