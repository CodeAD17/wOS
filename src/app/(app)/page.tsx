import React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { ProjectRepository } from '@/server/repositories';
import { createProjectAction } from '@/server/actions/projectActions';

export default async function WorkspaceHome() {
  const projects = await ProjectRepository.findAll();

  return (
    <>
      <header className="z-50 flex h-[60px] w-full shrink-0 items-center justify-between border-b border-white/10 bg-[#0A0A0C]/90 backdrop-blur-md px-6">
        <div>
          <h1 className="text-[15px] font-semibold text-white tracking-tight">Workspace</h1>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-white/5 border border-white/10 text-[12px] text-white/60">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            {projects.length} Active
          </div>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto px-6 py-10 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10">
            <h2 className="text-[28px] font-semibold tracking-tight text-white mb-2">Your Systems.</h2>
            <p className="text-[14px] text-white/50 font-light">Select a client architecture to begin discovery or review delivery.</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-8 items-start">
            
            {/* Project List Column */}
            <div className="space-y-4">
              <div className="flex items-center justify-between px-1 mb-2">
                <h3 className="text-[12px] font-medium text-white/50 uppercase tracking-widest">Recent Projects</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {projects.map((project) => (
                  <Link key={project.id} href={`/projects/${project.id}`} className="group relative flex flex-col p-5 rounded-[20px] border border-white/10 bg-[#0A0A0C]/80 backdrop-blur-xl hover:bg-white/[0.02] transition-all duration-300 hover:shadow-[0_8px_30px_-10px_rgba(255,255,255,0.05)] hover:-translate-y-0.5">
                    <div className="flex items-start justify-between mb-8">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/70 shadow-inner group-hover:bg-white/10 transition-colors">
                        <span className="material-symbols-outlined text-[20px]">schema</span>
                      </div>
                      <div className="px-2.5 py-1 rounded-md border border-white/5 bg-white/5 text-[10px] text-white/50 uppercase tracking-widest font-mono">
                        {project.currentPhase.split(':')[0]}
                      </div>
                    </div>
                    
                    <div>
                      <h2 className="text-[16px] font-semibold text-white tracking-tight mb-1">{project.name}</h2>
                      <div className="text-[13px] text-white/50 font-light mb-5">{project.clientName}</div>
                    </div>
                    
                    <div className="flex items-center gap-4 text-[12px] pt-4 border-t border-white/10 mt-auto">
                      <div className="flex flex-col gap-1">
                        <span className="text-[10px] text-white/30 uppercase tracking-wider">Health</span>
                        <span className="text-white/80 font-mono">{project.health.architectureHealth}%</span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="text-[10px] text-white/30 uppercase tracking-wider">Risk</span>
                        <span className={cn("font-mono", project.health.riskLevel === 'Low' ? 'text-emerald-400' : 'text-red-400')}>{project.health.riskLevel}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Quick Create Column */}
            <div className="sticky top-0">
              <form action={createProjectAction} className="relative p-6 rounded-[24px] border border-white/10 bg-[#0A0A0C]/80 backdrop-blur-xl shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none rounded-[24px]" />
                <div className="relative z-10 mb-6 flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 border border-white/10 shadow-inner">
                  <span className="material-symbols-outlined text-[20px] text-white/90">add</span>
                </div>
                <div className="relative z-10 mb-6">
                  <h2 className="text-[16px] font-semibold text-white tracking-tight mb-1">New Project</h2>
                  <p className="text-[13px] text-white/50 font-light">Deploy a new architectural workspace.</p>
                </div>
                
                <div className="relative z-10 space-y-4">
                  <div>
                    <label className="block text-[10px] font-medium text-white/50 uppercase tracking-wider mb-2">Project Name</label>
                    <input name="name" required placeholder="Project Apollo" className="w-full px-4 py-2.5 rounded-xl border border-white/10 bg-white/5 text-[13px] text-white placeholder:text-white/30 focus:outline-none focus:ring-1 focus:ring-white/30 focus:bg-white/10 transition-all font-light" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-medium text-white/50 uppercase tracking-wider mb-2">Client Name</label>
                    <input name="clientName" required placeholder="Acme Corp" className="w-full px-4 py-2.5 rounded-xl border border-white/10 bg-white/5 text-[13px] text-white placeholder:text-white/30 focus:outline-none focus:ring-1 focus:ring-white/30 focus:bg-white/10 transition-all font-light" />
                  </div>
                  <button className="w-full mt-2 px-4 py-2.5 rounded-xl bg-white text-black font-semibold text-[13px] hover:bg-white/90 transition-all shadow-[0_0_15px_rgba(255,255,255,0.1)]" type="submit">
                    Initialize
                  </button>
                </div>
              </form>
            </div>
            
          </div>
        </div>
      </main>
    </>
  );
}
