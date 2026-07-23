"use client";

import React from 'react';

const navItems = [
  { id: 'ai', label: 'AI', icon: 'auto_awesome', primary: true },
  { id: 'files', label: 'Files', icon: 'folder' },
  { id: 'meetings', label: 'Meetings', icon: 'groups' },
  { id: 'decisions', label: 'Decisions', icon: 'gavel' },
  { id: 'divider', isDivider: true },
  { id: 'timeline', label: 'Timeline', icon: 'timeline' },
  { id: 'tasks', label: 'Tasks', icon: 'task_alt' },
];

export function BottomNav() {
  const [activeTab, setActiveTab] = React.useState('ai');

  return (
    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-1 rounded-2xl border border-white/[0.08] bg-[#0A0A0A]/90 p-2 backdrop-blur-xl shadow-2xl z-[60]">
      {navItems.map((item, i) => {
        if (item.isDivider) {
          return <div key={`divider-${i}`} className="w-px h-8 bg-white/[0.08] mx-2" />;
        }
        
        return (
          <button
            key={item.id}
            onClick={(e) => {
              e.stopPropagation();
              setActiveTab(item.id);
            }}
            className={`flex flex-col items-center justify-center w-16 h-14 rounded-xl transition-colors ${
              activeTab === item.id
                ? 'bg-white/15 text-white' 
                : item.primary 
                  ? 'bg-white/5 hover:bg-white/15 text-white'
                  : 'text-[#888] hover:bg-white/5 hover:text-white'
            }`}
          >
            <span className="material-symbols-outlined text-[20px] mb-1">{item.icon}</span>
            <span className="text-[10px] font-medium tracking-wide">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}
