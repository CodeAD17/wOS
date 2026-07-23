"use client";

import React from 'react';

export default function DeliveryPage() {
  const [message, setMessage] = React.useState<string | null>(null);
  const [sprintCount, setSprintCount] = React.useState(4);

  return (
    <div className="flex h-full w-full bg-transparent overflow-y-auto">
      <div className="max-w-6xl w-full mx-auto p-8 md:p-12">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div>
            <h1 className="text-[40px] md:text-[56px] font-bold tracking-tighter text-white mb-2 leading-none">Delivery</h1>
            <p className="text-[14px] font-mono tracking-widest uppercase text-white/40">Execution & Telemetry</p>
          </div>
          <div className="flex gap-4">
            <button onClick={() => setMessage('Roadmap opened in prototype mode. Full milestone editor belongs to the delivery phase.')} className="px-5 py-3 border border-white/10 text-white/60 text-[13px] font-medium rounded-2xl hover:bg-white/5 hover:text-white transition-all shadow-sm">
              View Roadmap
            </button>
            <button onClick={() => { setSprintCount(prev => prev + 1); setMessage(`Sprint ${sprintCount + 1} created locally.`); }} className="px-5 py-3 bg-white text-black text-[13px] font-medium rounded-2xl hover:bg-white/90 hover:scale-[0.98] transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)]">
              New Sprint
            </button>
          </div>
        </div>
        
        {message && (
          <div className="mb-10 rounded-2xl border border-white/10 apple-glass p-4 text-[13px] text-white/80 shadow-2xl flex items-center gap-3">
            <span className="material-symbols-outlined text-[18px] text-emerald-400">info</span>
            {message}
          </div>
        )}

        {/* Top KPI Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-12">
          <div className="apple-glass rounded-[2rem] p-6 shadow-2xl relative overflow-hidden group hover:-translate-y-1 transition-transform">
            <div className="text-[10px] text-white/40 font-mono uppercase tracking-[0.2em] mb-4">Active Sprint</div>
            <div className="text-[32px] font-bold text-white tracking-tight mb-2">Sprint {sprintCount}</div>
            <div className="text-[12px] text-emerald-400/90 font-medium tracking-wide flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> On Track • Ends in 3 days
            </div>
          </div>
          
          <div className="apple-glass rounded-[2rem] p-6 shadow-2xl relative overflow-hidden group hover:-translate-y-1 transition-transform">
            <div className="text-[10px] text-white/40 font-mono uppercase tracking-[0.2em] mb-4">Completion</div>
            <div className="text-[32px] font-bold text-white tracking-tight mb-4">68%</div>
            <div className="w-full bg-black/40 rounded-full h-[4px] overflow-hidden border border-white/5">
              <div className="bg-white/80 h-full rounded-full shadow-[0_0_10px_rgba(255,255,255,0.5)]" style={{ width: '68%' }}></div>
            </div>
          </div>

          <div className="apple-glass rounded-[2rem] p-6 shadow-2xl relative overflow-hidden group hover:-translate-y-1 transition-transform">
            <div className="text-[10px] text-white/40 font-mono uppercase tracking-[0.2em] mb-4">QA Progress</div>
            <div className="text-[32px] font-bold text-white tracking-tight mb-4">12<span className="text-[20px] text-white/30">/15</span></div>
            <div className="w-full bg-black/40 rounded-full h-[4px] overflow-hidden flex border border-white/5">
              <div className="bg-emerald-400/80 h-full shadow-[0_0_10px_rgba(16,185,129,0.5)]" style={{ width: '80%' }}></div>
              <div className="bg-red-400/80 h-full shadow-[0_0_10px_rgba(248,113,113,0.5)]" style={{ width: '20%' }}></div>
            </div>
          </div>
          
          <div className="apple-glass-heavy rounded-[2rem] p-6 shadow-2xl relative overflow-hidden group hover:-translate-y-1 transition-transform border border-red-500/20">
            <div className="text-[10px] text-white/40 font-mono uppercase tracking-[0.2em] mb-4">Blockers</div>
            <div className="text-[32px] font-bold text-red-400/90 tracking-tight mb-2">1 Critical</div>
            <div className="text-[13px] text-white/60 truncate font-light">Awaiting Stripe keys.</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-10">
            <div>
              <h2 className="text-[18px] font-semibold text-white tracking-tight mb-6">Sprint Backlog</h2>
              <div className="apple-glass rounded-[2rem] overflow-hidden shadow-2xl p-2 border border-white/10">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="p-5 text-[10px] font-mono text-white/40 uppercase tracking-[0.2em]">Task</th>
                      <th className="p-5 text-[10px] font-mono text-white/40 uppercase tracking-[0.2em] w-32">Status</th>
                      <th className="p-5 text-[10px] font-mono text-white/40 uppercase tracking-[0.2em] w-32">Assignee</th>
                      <th className="p-5 text-[10px] font-mono text-white/40 uppercase tracking-[0.2em] w-24 text-right">Points</th>
                    </tr>
                  </thead>
                  <tbody className="text-[14px]">
                    <tr className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                      <td className="p-5 text-white font-medium tracking-tight">Setup PostgreSQL Schema</td>
                      <td className="p-5"><span className="px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">Done</span></td>
                      <td className="p-5 text-white/50">Alice</td>
                      <td className="p-5 text-white/50 text-right font-mono">3</td>
                    </tr>
                    <tr className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                      <td className="p-5 text-white font-medium tracking-tight">Configure Redis Cache</td>
                      <td className="p-5"><span className="px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest bg-white/5 border border-white/10 text-white/70">In Progress</span></td>
                      <td className="p-5 text-white/50">Bob</td>
                      <td className="p-5 text-white/50 text-right font-mono">2</td>
                    </tr>
                    <tr className="hover:bg-white/[0.02] transition-colors">
                      <td className="p-5 text-white font-medium tracking-tight">Stripe API Integration</td>
                      <td className="p-5"><span className="px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest bg-red-500/10 border border-red-500/20 text-red-400">Blocked</span></td>
                      <td className="p-5 text-white/50">Charlie</td>
                      <td className="p-5 text-white/50 text-right font-mono">5</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h2 className="text-[18px] font-semibold text-white tracking-tight mb-6">Deployment Status</h2>
              <div className="apple-glass rounded-[2rem] p-2 shadow-2xl border border-white/10">
                <div className="p-4 flex flex-col gap-2">
                  <div className="flex items-center justify-between p-4 rounded-xl hover:bg-white/[0.02] transition-colors border border-transparent hover:border-white/5">
                    <div className="flex items-center gap-5">
                      <div className="w-12 h-12 rounded-2xl bg-black/40 border border-white/5 flex items-center justify-center shadow-inner">
                        <span className="material-symbols-outlined text-[24px] text-emerald-400">cloud_done</span>
                      </div>
                      <div>
                        <div className="text-[15px] font-semibold text-white tracking-tight">Production Environment</div>
                        <div className="text-[13px] text-white/50 font-light mt-0.5">Deployed 4 hours ago via Vercel (commit: 8f9a2b4)</div>
                      </div>
                    </div>
                    <button onClick={() => setMessage('Production logs preview: no errors in the last deploy window.')} className="px-4 py-2 border border-white/10 text-white/60 hover:text-white text-[12px] font-medium rounded-xl hover:bg-white/5 transition-colors">Logs</button>
                  </div>
                  
                  <div className="h-px w-full bg-white/5 my-2"></div>
                  
                  <div className="flex items-center justify-between p-4 rounded-xl hover:bg-white/[0.02] transition-colors border border-transparent hover:border-white/5">
                    <div className="flex items-center gap-5">
                      <div className="w-12 h-12 rounded-2xl bg-black/40 border border-white/5 flex items-center justify-center shadow-inner">
                        <span className="material-symbols-outlined text-[24px] text-amber-400 animate-spin-slow">sync</span>
                      </div>
                      <div>
                        <div className="text-[15px] font-semibold text-white tracking-tight">Staging Environment</div>
                        <div className="text-[13px] text-white/50 font-light mt-0.5">Building... (commit: 1a3b5c7)</div>
                      </div>
                    </div>
                    <button onClick={() => setMessage('Preview URL copied to the local prototype activity feed.')} className="px-4 py-2 bg-white/10 border border-white/10 text-white text-[12px] font-medium rounded-xl hover:bg-white/20 transition-colors shadow-sm">Preview</button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Sidebar: Client Updates */}
          <div className="space-y-6">
            <div>
              <h2 className="text-[18px] font-semibold text-white tracking-tight mb-6">Client Updates</h2>
              <div className="apple-glass rounded-[2rem] p-8 shadow-2xl border border-white/10">
                <div className="relative border-l border-white/10 ml-3 space-y-10 mb-10">
                  
                  <div className="relative pl-8">
                    <span className="absolute -left-2 top-1 w-4 h-4 rounded-full bg-white ring-[6px] ring-[#0A0A0C]"></span>
                    <div className="text-[10px] text-white/40 mb-2 font-mono uppercase tracking-[0.2em]">Today, 10:00 AM</div>
                    <div className="text-[15px] font-semibold text-white mb-2 tracking-tight">Sprint 4 Mid-Point Update</div>
                    <div className="text-[13px] text-white/70 p-4 bg-black/40 border border-white/5 rounded-xl leading-relaxed font-light shadow-inner">
                      Database architecture is finalized. We are currently blocked on the Stripe integration pending production keys.
                    </div>
                  </div>

                  <div className="relative pl-8">
                    <span className="absolute -left-1.5 top-1 w-3 h-3 rounded-full bg-white/20 ring-[6px] ring-[#0A0A0C]"></span>
                    <div className="text-[10px] text-white/40 mb-2 font-mono uppercase tracking-[0.2em]">Jul 5, 2026</div>
                    <div className="text-[15px] font-medium text-white/80 mb-2 tracking-tight">Sprint 3 Completed</div>
                    <div className="text-[13px] text-white/50 leading-relaxed font-light">
                      API Gateway and core microservices were successfully deployed to staging. Client sign-off received.
                    </div>
                  </div>

                </div>
                
                <button onClick={() => setMessage('Client update drafted locally. Real posting comes with collaboration persistence.')} className="w-full py-4 bg-white/5 border border-white/10 text-white text-[14px] font-semibold rounded-xl hover:bg-white/10 transition-all shadow-sm">
                  Post New Update
                </button>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
