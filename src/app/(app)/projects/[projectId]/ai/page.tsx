import React from 'react';
import { ProjectRepository, AIMemoryRepository, AIRecommendationRepository } from '@/server/repositories';
import { notFound } from 'next/navigation';
import { AICopilotActions, RunAnalysisButton } from '@/components/ai/AICopilotActions';
import { cn } from '@/lib/utils';

export default async function AICopilotPage({ params }: { params: Promise<{ projectId: string }> }) {
  const { projectId } = await params;
  const project = await ProjectRepository.findById(projectId);
  
  if (!project) {
    notFound();
  }

  const recommendations = await AIRecommendationRepository.findByProjectId(projectId);
  const aiMemories = await AIMemoryRepository.findByProjectId(projectId);

  return (
    <div className="flex h-full w-full bg-transparent overflow-y-auto">
      <div className="max-w-6xl w-full mx-auto p-8 md:p-12">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div>
            <h1 className="text-[40px] md:text-[56px] font-bold tracking-tighter text-white mb-2 leading-none">Intelligence</h1>
            <p className="text-[14px] font-mono tracking-widest uppercase text-white/40">Copilot Analysis & Memory</p>
          </div>
          <RunAnalysisButton projectId={projectId} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          <div className="lg:col-span-2 space-y-8">
            <h2 className="text-[18px] font-semibold text-white tracking-tight">System Recommendations</h2>
            <div className="space-y-6">
              {recommendations.length > 0 ? recommendations.map(rec => (
                <div key={rec.id} className="apple-glass rounded-[2rem] p-8 shadow-2xl border border-white/10 relative overflow-hidden group hover:border-white/20 transition-all">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  
                  <div className="relative z-10 flex flex-col md:flex-row justify-between md:items-start mb-6 gap-4">
                    <h3 className="text-[20px] font-semibold text-white tracking-tight">{rec.title}</h3>
                    <span className={cn("px-4 py-1.5 rounded-full text-[10px] font-mono uppercase tracking-widest border", 
                      rec.impact === 'High' ? 'bg-red-500/10 border-red-500/20 text-red-400' : 'bg-white/5 border-white/10 text-white/60'
                    )}>
                      {rec.impact} Impact
                    </span>
                  </div>
                  
                  <p className="text-[15px] text-white/60 mb-8 font-light leading-relaxed relative z-10 max-w-xl">{rec.summary}</p>
                  
                  <div className="relative z-10 p-2 bg-black/40 rounded-2xl border border-white/5 inline-flex shadow-inner">
                    <AICopilotActions projectId={projectId} recommendationId={rec.id} />
                  </div>
                </div>
              )) : (
                <div className="apple-glass border border-dashed border-white/20 rounded-[3rem] p-16 text-center backdrop-blur-xl shadow-2xl flex flex-col items-center">
                  <span className="material-symbols-outlined text-[48px] text-white/20 mb-6">memory</span>
                  <p className="text-[15px] text-white/50 font-light">No active recommendations. Run an analysis scan to process the canvas topology.</p>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-8">
            <h2 className="text-[18px] font-semibold text-white tracking-tight">Active Memory Context</h2>
            
            <div className="apple-glass rounded-[2rem] p-8 shadow-2xl border border-white/10 relative overflow-hidden">
              <div className="pb-8 border-b border-white/10 flex items-end justify-between mb-8">
                <div>
                  <div className="text-[10px] font-mono text-white/40 uppercase tracking-[0.2em] mb-2">Memory Records</div>
                  <div className="text-[40px] font-bold text-white tracking-tighter leading-none">{aiMemories.length}</div>
                </div>
                <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                   <span className="material-symbols-outlined text-[20px] text-white/60">database</span>
                </div>
              </div>
              
              <div className="space-y-4">
                {aiMemories.filter(m => m.importance === 'critical').map(mem => (
                  <div key={mem.id} className="p-4 rounded-xl bg-red-500/5 border border-red-500/10 flex items-start gap-4 shadow-inner">
                    <span className="material-symbols-outlined text-[18px] text-red-400 mt-0.5">warning</span>
                    <div className="text-[13px] text-white/70 font-light leading-relaxed">
                      {mem.content}
                    </div>
                  </div>
                ))}

                {aiMemories.length === 0 && (
                  <div className="text-[13px] text-white/50 text-center py-8 font-light">
                    No intelligence records mapped to this system yet.
                  </div>
                )}
              </div>
            </div>
            
          </div>

        </div>
      </div>
    </div>
  );
}
