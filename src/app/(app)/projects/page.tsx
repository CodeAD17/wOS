import React from 'react';
import Link from 'next/link';
import { createProjectAction } from '@/server/actions/projectActions';
import { ProjectRepository } from '@/server/repositories';

export default async function ProjectsPage() {
  const projects = await ProjectRepository.findAll();

  return (
    <div className="flex h-full w-full flex-col">
      <header className="wos-main-surface z-50 flex h-[60px] w-full shrink-0 items-center border-b border-outline-variant px-6">
        <h1 className="font-bold text-on-surface text-lg">All Projects</h1>
      </header>
      <main className="wos-main-surface flex-1 overflow-y-auto p-8">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 lg:grid-cols-[1fr_360px]">
          <section className="space-y-4">
            <div>
              <h2 className="text-2xl font-semibold text-on-surface">Project Directory</h2>
              <p className="mt-1 text-sm text-on-surface-variant">Every client operating system currently managed in wOS.</p>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {projects.map(project => (
                <Link key={project.id} href={`/projects/${project.id}`} className="neo-card block p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-medium text-on-surface">{project.name}</h3>
                      <p className="mt-1 text-sm text-on-surface-variant">{project.clientName}</p>
                    </div>
                    <span className="rounded border border-outline-variant bg-surface-variant px-2 py-1 text-[11px] font-tech uppercase text-on-surface-variant">{project.status}</span>
                  </div>
                  <div className="mt-6 grid grid-cols-3 gap-3 border-t border-outline-variant pt-4 text-xs">
                    <div>
                      <div className="font-tech uppercase text-on-surface-variant">Scope</div>
                      <div className="mt-1 text-system-green">{project.health.scopeClarity}%</div>
                    </div>
                    <div>
                      <div className="font-tech uppercase text-on-surface-variant">Risk</div>
                      <div className="mt-1 text-system-amber">{project.health.riskLevel}</div>
                    </div>
                    <div>
                      <div className="font-tech uppercase text-on-surface-variant">Phase</div>
                      <div className="mt-1 truncate text-on-surface">{project.currentPhase.split(':')[0]}</div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
          <form action={createProjectAction} className="neo-card h-fit p-5">
            <div className="mb-5">
              <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-surface-variant">
                <span className="material-symbols-outlined text-[20px] text-on-surface">add</span>
              </div>
              <h2 className="text-lg font-medium text-on-surface">Create Project</h2>
              <p className="mt-1 text-sm text-on-surface-variant">Creates a real local project, canvas, and discovery anchor.</p>
            </div>
            <div className="space-y-3">
              <label className="block text-xs font-tech uppercase tracking-wider text-on-surface-variant">Project Name</label>
              <input name="name" required placeholder="Acme Client OS" className="codex-field w-full rounded-xl px-3 py-2 text-sm text-on-surface outline-none" />
              <label className="block text-xs font-tech uppercase tracking-wider text-on-surface-variant">Client Name</label>
              <input name="clientName" required placeholder="Acme Inc." className="codex-field w-full rounded-xl px-3 py-2 text-sm text-on-surface outline-none" />
              <button type="submit" className="neo-btn w-full">
                Create and Open
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
