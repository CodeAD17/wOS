"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const GlobalNav = [
  { label: 'Home', icon: 'home', path: '/' },
  { label: 'Projects', icon: 'folder', path: '/projects' },
  { label: 'Automations', icon: 'bolt', path: '/automations' },
  { label: 'Integrations', icon: 'hub', path: '/integrations' },
  { label: 'Settings', icon: 'settings', path: '/settings' },
];

const ProjectNav = [
  { label: 'Overview', icon: 'home', path: '' },
  { label: 'Discovery', icon: 'fact_check', path: '/discovery' },
  { label: 'Architecture', icon: 'account_tree', path: '/canvas' },
  { label: 'AI workspace', icon: 'auto_awesome', path: '/ai' },
  { label: 'Delivery', icon: 'rocket_launch', path: '/delivery' },
  { label: 'Decisions', icon: 'gavel', path: '/decisions' },
  { label: 'Business', icon: 'monitoring', path: '/business' },
  { label: 'Onboarding', icon: 'how_to_reg', path: '/airlock' },
];

export function Sidebar() {
  const pathname = usePathname();
  
  const match = pathname.match(/^\/projects\/([^/]+)/);
  const projectId = match ? match[1] : undefined;
  const visibleWorkspaceNav = projectId ? GlobalNav.slice(0, 2) : GlobalNav;

  return (
    <aside className="z-50 flex h-full w-[264px] shrink-0 select-none flex-col overflow-hidden border-r border-white/[0.05] bg-black/20 backdrop-blur-xl">
      <Link href="/" className="group flex h-[68px] items-center gap-3 px-5 transition-colors hover:bg-white/[0.035]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/wos-mark-dark.png" alt="wOS" className="h-8 w-8 rounded-[9px] object-cover grayscale contrast-125" />
        <div className="min-w-0">
          <div className="text-[16px] font-semibold tracking-[-0.01em] text-on-surface">wOS</div>
          <div className="text-[11px] text-on-surface-variant">WebOvens workspace</div>
        </div>
        <div className="ml-auto flex h-7 w-7 items-center justify-center rounded-md text-on-surface-variant opacity-0 transition-opacity group-hover:opacity-100">
          <span className="material-symbols-outlined text-[16px]">arrow_outward</span>
        </div>
      </Link>

      <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-4 text-[14px]">
        
        {/* ═══ Project Navigation ═══ */}
        {projectId && (
          <div>
            <div className="px-3 pb-2 text-[12px] font-medium text-on-surface-variant">Project</div>
            <div className="space-y-1">
              {ProjectNav.map((item) => {
                const fullPath = `/projects/${projectId}${item.path}`;
                const isActive = pathname === fullPath || (item.path !== '' && pathname.startsWith(fullPath));
                return (
                  <Link
                    key={item.label}
                    href={fullPath}
                    className={`codex-nav-item flex w-full items-center gap-3 rounded-lg px-3 py-2 transition-colors ${
                      isActive
                        ? "codex-nav-item-active font-medium"
                        : ""
                    }`}
                  >
                    <span className={`material-symbols-outlined text-[18px] ${isActive ? 'text-on-surface' : 'text-on-surface-variant'}`}>{item.icon}</span>
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        {/* ═══ Global Navigation ═══ */}
        <div>
          <div className="px-3 pb-2 text-[12px] font-medium text-on-surface-variant">{projectId ? 'Back to workspace' : 'Workspace'}</div>
          <div className="space-y-1">
            {visibleWorkspaceNav.map((item) => {
              const isActive = pathname === item.path || (item.path === '/' && pathname === '/') || (item.path !== '/' && pathname.startsWith(item.path) && !projectId);
              return (
                <Link
                  key={item.label}
                  href={item.path}
                  className={`codex-nav-item flex w-full items-center gap-3 rounded-lg px-3 py-2 transition-colors ${
                    isActive
                      ? "codex-nav-item-active font-medium"
                      : ""
                  }`}
                >
                  <span className={`material-symbols-outlined text-[18px] ${isActive ? 'text-on-surface' : 'text-on-surface-variant'}`}>{item.icon}</span>
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      </nav>

      {/* ═══ Footer ═══ */}
      <div className="border-t border-white/[0.09] p-3">
        <div className="flex items-center gap-3 rounded-lg px-2 py-2 text-sm hover:bg-white/[0.04]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/aditya-profile.jpg" alt="Aditya Jaiswal" className="h-8 w-8 rounded-full border border-white/15 object-cover" />
          <div className="min-w-0 flex-1">
            <div className="truncate text-[13px] font-medium text-on-surface">Aditya Jaiswal</div>
            <div className="text-[11px] text-on-surface-variant">WebOvens</div>
          </div>
          <span className="material-symbols-outlined text-[17px] text-on-surface-variant">more_horiz</span>
        </div>
      </div>
    </aside>
  );
}
