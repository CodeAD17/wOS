import React from 'react';
import { Sidebar } from "@/components/app-shell/Sidebar";

export default function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      {/* Mobile Blocker Overlay */}
      <div className="codex-app-bg fixed inset-0 z-[100] flex h-screen w-full flex-col items-center justify-center bg-background p-8 text-center md:hidden">
        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl border border-outline-variant bg-surface">
          <span className="material-symbols-outlined text-[28px] text-on-surface">desktop_windows</span>
        </div>
        <h1 className="text-xl font-bold text-on-surface mb-2">Desktop Required</h1>
        <p className="text-sm text-on-surface-variant max-w-[300px]">
          wOS is a dense engineering environment optimized for desktop screens. Please switch to a larger device to continue.
        </p>
      </div>

      {/* Main Desktop Application */}
      <div className="codex-app-bg hidden h-screen w-full overflow-hidden bg-background md:flex">
        <Sidebar />
        <div className="wos-universe" aria-hidden="true">
          <span className="wos-starfield" />
          <span className="wos-meteor wos-meteor-one" />
          <span className="wos-meteor wos-meteor-two" />
        </div>
        <div className="relative z-10 flex h-full min-w-0 flex-1 flex-col">
          {children}
        </div>
      </div>
    </>
  );
}
