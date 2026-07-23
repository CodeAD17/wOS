import React from 'react';
import { ProjectRepository } from '@/server/repositories';
import { notFound } from 'next/navigation';

export default async function ProjectCommandCenter({ params }: { params: Promise<{ projectId: string }> }) {
  const { projectId } = await params;
  const project = await ProjectRepository.findById(projectId);
  
  if (!project) {
    notFound();
  }

  return (
    <div className="flex h-full w-full bg-transparent">
      <div className="flex-1 p-8 md:p-12 overflow-y-auto max-w-5xl mx-auto">
        
        <div className="mb-12">
          <h1 className="text-[40px] md:text-[56px] font-bold tracking-tighter text-white mb-2 leading-none">{project.name}</h1>
          <h2 className="text-[14px] font-mono tracking-widest uppercase text-white/40">Command Center</h2>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          <div className="apple-glass rounded-[2rem] p-8 shadow-2xl relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
            <h2 className="text-[10px] font-mono text-white/40 uppercase tracking-[0.2em] mb-6 relative z-10">Current Phase</h2>
            <div className="text-[24px] font-medium text-white mb-2 tracking-tight relative z-10">{project.currentPhase}</div>
            <div className="text-[14px] text-white/50 mb-8 font-light leading-relaxed relative z-10 max-w-sm">Objective: Complete architectural scoping and finalize discovery inputs.</div>
            
            <div className="w-full bg-black/40 rounded-full h-[4px] mt-4 overflow-hidden relative z-10 border border-white/5 shadow-inner">
              <div className="bg-white/80 h-full rounded-full w-1/3 shadow-[0_0_10px_rgba(255,255,255,0.5)]"></div>
            </div>
            <div className="text-[10px] font-mono text-white/40 mt-4 text-right tracking-widest relative z-10">33% COMPLETE</div>
          </div>
          
          <div className="apple-glass rounded-[2rem] p-8 shadow-2xl relative overflow-hidden">
            <h2 className="text-[10px] font-mono text-white/40 uppercase tracking-[0.2em] mb-6 relative z-10">Next Actions</h2>
            <ul className="space-y-4 relative z-10">
              <li className="flex gap-4 items-start p-3 rounded-xl hover:bg-white/[0.02] transition-colors border border-transparent hover:border-white/[0.05]">
                <input type="checkbox" className="mt-1 appearance-none w-[16px] h-[16px] border border-white/20 bg-black/40 checked:bg-white checked:border-white rounded cursor-pointer transition-colors shadow-inner" />
                <div>
                  <div className="text-[14px] text-white font-medium tracking-tight">Review AI risk assessment</div>
                  <div className="text-[12px] text-white/40 mt-1 font-light">Assigned to: Lead Architect</div>
                </div>
              </li>
              <li className="flex gap-4 items-start p-3 rounded-xl hover:bg-white/[0.02] transition-colors border border-transparent hover:border-white/[0.05]">
                <input type="checkbox" className="mt-1 appearance-none w-[16px] h-[16px] border border-white/20 bg-black/40 checked:bg-white checked:border-white rounded cursor-pointer transition-colors shadow-inner" />
                <div>
                  <div className="text-[14px] text-white font-medium tracking-tight">Confirm Identity Provider</div>
                  <div className="text-[12px] text-white/40 mt-1 font-light">Pending decision on Canvas</div>
                </div>
              </li>
            </ul>
          </div>
          
        </div>
      </div>
      
    </div>
  );
}
