"use client";

import React, { useState } from 'react';
import { CanvasNode, NodeMetadata } from '@/types';
import { cn } from '@/lib/utils';

interface RightIntelligencePanelProps {
  selectedNode?: CanvasNode;
  metadata?: NodeMetadata;
  onResolve?: (nodeId: string, component: string) => void;
  isResolving?: boolean;
  onClose?: () => void;
}

export function RightIntelligencePanel({ selectedNode, metadata, onResolve, isResolving, onClose }: RightIntelligencePanelProps) {
  const [activeTab, setActiveTab] = useState('Overview');

  if (!selectedNode || !metadata) {
    return null;
  }

  const handleResolve = () => {
    if (onResolve && metadata.missingComponents.length > 0) {
      onResolve(selectedNode.id, metadata.missingComponents[0]);
    }
  };

  return (
    <aside className="flex w-[380px] h-full shrink-0 flex-col overflow-y-auto apple-glass-heavy border-l border-white/10 select-none z-40 relative shadow-[0_0_60px_rgba(0,0,0,0.8)]">
      
      {/* Header */}
      <div className="px-8 pt-10 pb-6 relative">
        {onClose && (
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-colors"
          >
            <span className="material-symbols-outlined text-[16px]">close</span>
          </button>
        )}
        <h2 className="text-[24px] font-bold text-white tracking-tight mb-2">
          Node Intelligence
        </h2>
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-[16px] text-white/40">psychology</span>
          <span className="text-[11px] font-mono tracking-widest text-white/40 uppercase">{metadata.role?.replace('Role: ', '') || 'Senior Software Architect'}</span>
        </div>
      </div>
      
      {/* Tabs - Apple Unified Segmented Control Style */}
      <div className="px-8 mb-8">
        <div className="flex bg-black/40 rounded-xl p-1 border border-white/5 shadow-inner relative">
          {['Overview', 'Dependencies', 'Risks'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "flex-1 py-2 text-[12px] font-semibold rounded-lg transition-all relative z-10",
                activeTab === tab ? "text-black bg-white shadow-md" : "text-white/40 hover:text-white/80"
              )}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>
      
      {/* Content Area */}
      <div className="flex-1 px-8 flex flex-col gap-8 pb-10">
        
        {/* Score */}
        <div className="apple-glass rounded-2xl p-6 border border-white/5 relative overflow-hidden shadow-inner group">
          <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent opacity-50" />
          <div className="relative z-10">
            <div className="text-[10px] tracking-[0.2em] text-white/40 uppercase font-mono mb-2">
              Architecture Score
            </div>
            <div className="text-[48px] font-bold tracking-tighter text-emerald-400 flex items-baseline gap-1">
              {metadata.score}<span className="text-[20px] text-emerald-400/30">/100</span>
            </div>
          </div>
        </div>

        {/* Risks */}
        {metadata.risks && metadata.risks !== "None identified." && (
          <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-6 shadow-inner">
            <div className="flex items-center gap-2 mb-4">
              <span className="material-symbols-outlined text-[18px] text-amber-400">warning</span>
              <span className="text-[10px] tracking-[0.2em] text-amber-400 uppercase font-mono font-medium">
                Identified Risks
              </span>
            </div>
            <p className="text-[14px] text-white/70 leading-relaxed font-light">
              {metadata.risks}
            </p>
          </div>
        )}

        {/* Missing Components */}
        {metadata.missingComponents && metadata.missingComponents.length > 0 && (
          <div>
            <div className="text-[10px] tracking-[0.2em] text-white/40 uppercase font-mono mb-4">
              Missing Components
            </div>
            <div className="flex flex-wrap gap-2">
              {metadata.missingComponents.map((comp, idx) => (
                <div key={idx} className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white/80 text-[13px] font-mono shadow-inner">
                  {comp}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Recommended Step */}
        {metadata.recommendedStep && (
          <div className="mt-4">
            <button 
              onClick={handleResolve}
              disabled={isResolving || metadata.missingComponents.length === 0}
              className="w-full bg-white text-black font-semibold text-[14px] py-4 rounded-xl hover:bg-white/90 hover:scale-[0.98] transition-all disabled:opacity-50 disabled:hover:scale-100 flex justify-center items-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.1)]"
            >
              {isResolving ? (
                <><span className="material-symbols-outlined text-[18px] animate-spin">refresh</span> Synthesizing...</>
              ) : (
                <>Resolve Missing Components</>
              )}
            </button>
            <p className="text-[12px] text-white/40 text-center mt-4 font-light leading-relaxed px-4">
              {metadata.recommendedStep}
            </p>
          </div>
        )}

        {/* Impacts */}
        <div className="grid grid-cols-2 gap-4 mt-auto pt-6 border-t border-white/10">
          <div>
            <div className="text-[10px] tracking-[0.2em] text-white/40 uppercase font-mono mb-2">
              Cost Impact
            </div>
            <div className="text-[16px] text-white font-medium tracking-tight">
              {metadata.costImpact || 'TBD'}
            </div>
          </div>
          <div>
            <div className="text-[10px] tracking-[0.2em] text-white/40 uppercase font-mono mb-2">
              Timeline Impact
            </div>
            <div className="text-[16px] text-white font-medium tracking-tight">
              {metadata.timelineImpact || 'TBD'}
            </div>
          </div>
        </div>

      </div>
    </aside>
  );
}
