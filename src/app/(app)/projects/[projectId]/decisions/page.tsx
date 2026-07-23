import React from 'react';
import { createDecisionAction } from '@/server/actions/decisionActions';
import { DecisionRepository } from '@/server/repositories';
import { cn } from '@/lib/utils';

export default async function DecisionsPage({ params }: { params: Promise<{ projectId: string }> }) {
  const { projectId } = await params;
  const decisions = await DecisionRepository.findByProjectId(projectId);
  const createDecision = createDecisionAction.bind(null, projectId);

  return (
    <div className="flex h-full w-full bg-transparent overflow-y-auto">
      <div className="max-w-4xl w-full mx-auto p-8 md:p-12">
        
        <div className="mb-16">
          <h1 className="text-[40px] md:text-[56px] font-bold tracking-tighter text-white mb-2 leading-none">Decisions</h1>
          <p className="text-[14px] font-mono tracking-widest uppercase text-white/40">Ledger & Scope Control</p>
        </div>

        <form action={createDecision} className="mb-16 apple-glass rounded-[2rem] p-8 border border-white/10 shadow-2xl">
          <div className="mb-8 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shadow-inner">
              <span className="material-symbols-outlined text-[20px] text-white/80">edit_note</span>
            </div>
            <h2 className="text-[18px] font-semibold text-white tracking-tight">Record Decision</h2>
          </div>
          
          {/* Apple Settings Style Form Group */}
          <div className="rounded-2xl border border-white/10 bg-black/40 overflow-hidden shadow-inner mb-6">
            <input name="title" required placeholder="Decision Title" className="w-full px-5 py-4 text-[15px] font-medium text-white placeholder:text-white/30 bg-transparent outline-none border-b border-white/10" />
            <textarea name="context" required placeholder="Context and why this matters" className="w-full min-h-[100px] px-5 py-4 text-[14px] text-white placeholder:text-white/30 bg-transparent outline-none border-b border-white/10 resize-none font-light leading-relaxed" />
            <textarea name="decision" required placeholder="Approved direction / proposed decision" className="w-full min-h-[100px] px-5 py-4 text-[14px] text-white placeholder:text-white/30 bg-transparent outline-none border-b border-white/10 resize-none font-light leading-relaxed" />
            
            <div className="px-5 py-2 flex items-center justify-between">
              <span className="text-[13px] text-white/50">Status</span>
              <select name="status" className="bg-transparent text-[14px] text-white font-medium outline-none appearance-none cursor-pointer text-right min-w-[120px]">
                <option value="Draft" className="text-black">Draft</option>
                <option value="Pending Client" className="text-black">Pending Client</option>
                <option value="Approved" className="text-black">Approved</option>
                <option value="Rejected" className="text-black">Rejected</option>
              </select>
            </div>
          </div>
          
          <div className="flex justify-end">
            <button type="submit" className="px-6 py-3 rounded-xl bg-white text-black text-[14px] font-semibold hover:bg-white/90 hover:scale-[0.98] transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)]">
              Save to Ledger
            </button>
          </div>
        </form>

        <div className="relative">
          {/* Timeline track */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-white/20 via-white/10 to-transparent" />
          
          <div className="space-y-12">
            {decisions.length === 0 && (
              <div className="apple-glass rounded-[2rem] border border-dashed border-white/20 p-12 text-center backdrop-blur-xl shadow-2xl ml-16">
                <span className="material-symbols-outlined text-[32px] text-white/20 mb-4">history</span>
                <p className="text-[14px] text-white/50 font-light">No decisions recorded yet. Add the first architecture or scope decision above.</p>
              </div>
            )}
            
            {decisions.map(decision => (
              <div key={decision.id} className="relative pl-24">
                {/* Timeline node */}
                <div className="absolute left-6 top-6 w-5 h-5 rounded-full bg-black border-[4px] border-[#1A1A1A] z-10 shadow-[0_0_10px_rgba(255,255,255,0.1)] flex items-center justify-center">
                   <div className={cn("w-2 h-2 rounded-full", 
                     decision.status === 'Approved' ? 'bg-emerald-400' :
                     decision.status === 'Pending Client' ? 'bg-amber-400' :
                     'bg-white/40'
                   )} />
                </div>
                
                <div className="apple-glass rounded-[2rem] p-8 border border-white/10 hover:border-white/20 transition-all cursor-pointer group shadow-2xl relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  
                  <div className="relative z-10 flex flex-col md:flex-row justify-between md:items-start mb-6 gap-4">
                    <h3 className="text-[18px] font-semibold text-white tracking-tight">{decision.title}</h3>
                    <span className={cn("text-[10px] font-mono tracking-widest uppercase px-3 py-1.5 rounded-full border",
                      decision.status === 'Approved' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' :
                      decision.status === 'Pending Client' ? 'bg-amber-500/10 border-amber-500/20 text-amber-400' :
                      'bg-white/5 border-white/10 text-white/60'
                    )}>
                      {decision.status}
                    </span>
                  </div>
                  
                  <div className="relative z-10 mb-6">
                    <div className="text-[10px] font-mono text-white/30 uppercase tracking-widest mb-2">Context</div>
                    <p className="text-[14px] text-white/60 leading-relaxed font-light">{decision.context}</p>
                  </div>
                  
                  <div className="relative z-10 mb-8 p-5 rounded-2xl bg-black/40 border border-white/5 shadow-inner">
                    <div className="text-[10px] font-mono text-white/30 uppercase tracking-widest mb-2">Resolution</div>
                    <p className="text-[14px] text-white/80 leading-relaxed font-medium">{decision.decision}</p>
                  </div>
                  
                  <div className="relative z-10 flex items-center gap-6 text-[10px] text-white/40 font-mono uppercase tracking-widest pt-5 border-t border-white/5">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-[14px]">person</span>
                      {decision.ownerId}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-[14px]">calendar_today</span>
                      {decision.createdAt.slice(0, 10)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
