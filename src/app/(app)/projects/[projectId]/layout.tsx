import React from 'react';
import { TopMetricsBar } from '@/components/app-shell/TopMetricsBar';
import { ProjectRepository } from '@/server/repositories';
import { notFound } from 'next/navigation';

export default async function ProjectLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ projectId: string }>;
}) {
  const { projectId } = await params;
  const project = await ProjectRepository.findById(projectId);

  if (!project) {
    notFound();
  }

  return (
    <>
      <TopMetricsBar project={project} />
      <div className="flex flex-1 overflow-hidden">
        <main className="wos-main-surface flex flex-1 flex-col overflow-hidden">
          {children}
        </main>
      </div>
    </>
  );
}
