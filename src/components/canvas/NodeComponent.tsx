"use client";

import React, { useRef } from 'react';
import { CanvasNode } from '../../types';

interface NodeComponentProps {
  node: CanvasNode;
  isSelected: boolean;
  onSelect: (node: CanvasNode) => void;
  onMove: (id: string, dx: number, dy: number) => void;
  hasWarning?: boolean;
  scale?: number;
  onConnectStart?: (id: string) => void;
  onConnectDrop?: (id: string) => void;
}

export function NodeComponent({ node, isSelected, onSelect, onMove, hasWarning, scale = 1, onConnectStart, onConnectDrop }: NodeComponentProps) {
  const nodeRef = useRef<HTMLDivElement>(null);
  
  const handleMouseDown = (e: React.MouseEvent) => {
    // Only drag from header
    if (!(e.target as HTMLElement).closest('.node-header')) return;
    
    e.preventDefault();
    onSelect(node);
    
    const startX = e.clientX;
    const startY = e.clientY;
    
    const handleMouseMove = (moveEvent: MouseEvent) => {
      const dx = (moveEvent.clientX - startX) / scale;
      const dy = (moveEvent.clientY - startY) / scale;
      onMove(node.id, dx, dy);
    };
    
    const handleMouseUp = () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
  };
  
  return (
    <div
      ref={nodeRef}
      className={`absolute select-none rounded-xl border ${isSelected ? 'border-primary/65 ring-2 ring-primary/10' : 'border-outline-variant'} bg-[#202023] shadow-[0_8px_20px_rgba(0,0,0,0.18)] transition-colors duration-150 hover:border-outline`}
      style={{
        left: node.positionX,
        top: node.positionY,
        width: node.width,
        height: node.height,
      }}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(node);
      }}
      onMouseUp={(e) => {
        if (onConnectDrop) {
          e.stopPropagation();
          onConnectDrop(node.id);
        }
      }}
    >
      {/* Right Connector */}
      <div 
        className="absolute top-1/2 -right-3 w-6 h-6 -translate-y-1/2 flex items-center justify-center cursor-crosshair z-10 opacity-0 hover:opacity-100 group-hover:opacity-100 transition-opacity"
        onMouseDown={(e) => {
          e.stopPropagation();
          e.preventDefault();
          onConnectStart?.(node.id);
        }}
      >
        <div className="w-2.5 h-2.5 rounded-full bg-white/40 hover:bg-white transition-colors border border-white/20" />
      </div>

      {/* Left Connector */}
      <div 
        className="absolute top-1/2 -left-3 w-6 h-6 -translate-y-1/2 flex items-center justify-center cursor-crosshair z-10 opacity-0 hover:opacity-100 group-hover:opacity-100 transition-opacity"
        onMouseDown={(e) => {
          e.stopPropagation();
          e.preventDefault();
          onConnectStart?.(node.id);
        }}
      >
        <div className="w-2.5 h-2.5 rounded-full bg-white/40 hover:bg-white transition-colors border border-white/20" />
      </div>

      <div 
        className="node-header flex h-10 cursor-grab items-center gap-2 rounded-t-xl border-b border-outline-variant bg-white/[0.025] px-3 active:cursor-grabbing"
        onMouseDown={handleMouseDown}
      >
        <span className="material-symbols-outlined text-[17px] text-on-surface-variant">{node.icon}</span>
        <span className="font-medium text-sm text-on-surface truncate flex-1">{node.title}</span>
        {hasWarning && (
          <span className="material-symbols-outlined text-[16px] text-system-red animate-pulse" title="Missing Architecture Components">warning</span>
        )}
        {!hasWarning && node.riskLevel !== 'Low' && (
          <span className="h-2 w-2 rounded-full bg-system-amber" title="Risk Identified"></span>
        )}
      </div>
      <div className="p-3">
        <div className="flex justify-between items-center mb-2">
          <span className="text-[10px] text-on-surface-variant font-tech uppercase tracking-wider">Status</span>
          <span className={`rounded-md px-2 py-0.5 text-[11px] font-medium ${node.status.includes('Risk') ? 'bg-system-red/15 text-system-red' : 'bg-system-green/15 text-system-green'}`}>
            {node.status}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-[10px] text-on-surface-variant font-tech uppercase tracking-wider">Complexity</span>
          <span className="text-[11px] text-on-surface font-medium">{node.complexity}</span>
        </div>
      </div>
    </div>
  );
}
