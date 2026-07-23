"use client";

import React from 'react';
import { Project } from '@/types';

interface TopMetricsBarProps {
  project?: Project;
}

export function TopMetricsBar({ project }: TopMetricsBarProps) {
  if (!project) {
    return (
      <header className="wos-main-surface z-50 flex h-[60px] w-full shrink-0 select-none items-center justify-between border-b border-outline-variant px-5">
        <div className="flex items-center gap-3 text-[15px] font-semibold text-on-surface">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/wos-mark-dark.png" alt="wOS" className="h-6 w-6 rounded-[7px] object-cover grayscale contrast-125" />
          wOS
        </div>
        <div className="flex items-center gap-3">
           <button className="rounded-md p-2 text-on-surface-variant transition-colors hover:bg-white/[0.055] hover:text-on-surface" title="Search (Cmd+K)">
             <span className="material-symbols-outlined text-[18px]">search</span>
           </button>
           <div className="ml-2 h-8 w-8 overflow-hidden rounded-full border border-outline-variant bg-surface-variant">
             {/* eslint-disable-next-line @next/next/no-img-element */}
             <img alt="Aditya Jaiswal" className="h-full w-full object-cover" src="/brand/aditya-profile.jpg" />
           </div>
        </div>
      </header>
    );
  }

  const { health } = project;

  return (
    <div className="flex flex-col w-full shrink-0 z-50 select-none">
      {/* Primary Header */}
      <header className="wos-main-surface flex h-[60px] w-full items-center justify-between border-b border-outline-variant px-5">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3 text-[15px] font-semibold text-on-surface">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/wos-mark-dark.png" alt="wOS" className="h-7 w-7 rounded-[8px] object-cover grayscale contrast-125" />
            <span>{project.name}</span>
          </div>
          <div className="rounded-md border border-outline-variant bg-surface px-2.5 py-1 text-[11px] text-on-surface-variant">
            {project.currentPhase}
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <button className="flex h-8 items-center gap-2 rounded-md px-2.5 text-on-surface-variant transition-colors hover:bg-white/[0.055] hover:text-on-surface" title="Search (Cmd+K)">
            <span className="material-symbols-outlined text-[18px]">search</span>
            <span className="text-[12px] font-tech hidden md:inline-block">Cmd+K</span>
          </button>
          <button className="relative flex h-8 w-8 items-center justify-center rounded-md text-on-surface-variant transition-colors hover:bg-white/[0.055] hover:text-on-surface" title="Notifications">
            <span className="material-symbols-outlined text-[18px]">notifications</span>
            <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-system-green" />
          </button>
          <div className="ml-1 h-8 w-8 overflow-hidden rounded-full border border-outline-variant bg-surface-variant">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="Aditya Jaiswal" className="h-full w-full object-cover" src="/brand/aditya-profile.jpg" />
          </div>
        </div>
      </header>
      
      {/* Trust Metrics Bar */}
      <div className="wos-main-surface flex h-[42px] w-full items-center gap-6 overflow-x-auto border-b border-outline-variant px-5 text-[12px]">
        <div className="flex items-center gap-2">
          <span className="text-on-surface-variant">Scope</span>
          <span className="font-medium text-on-surface">{health.scopeClarity}%</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-on-surface-variant">Architecture</span>
          <span className="font-medium text-on-surface">{health.architectureHealth}%</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-on-surface-variant">Risk</span>
          <span className={`font-medium ${health.riskLevel === 'Low' ? 'text-system-green' : 'text-system-amber'}`}>
            {health.riskLevel}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-on-surface-variant">Pending decisions</span>
          <span className="font-medium text-on-surface">{health.pendingDecisions}</span>
        </div>
      </div>
    </div>
  );
}
