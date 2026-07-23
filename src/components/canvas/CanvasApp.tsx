"use client";

import React, { useState } from 'react';
import { CanvasArea } from './CanvasArea';
import { CanvasNode, Connection, NodeMetadata } from '../../types';
import { createCanvasNodeAction, deleteCanvasNodeAction, createConnectionAction } from '../../server/actions/canvasActions';
import { RightIntelligencePanel } from '../app-shell/RightIntelligencePanel';
import { BottomNav } from './BottomNav';
import { analyzeNodeContext, resolveArchitectureGap } from '../../server/actions/aiActions';

interface CanvasAppProps {
  initialNodes: CanvasNode[];
  initialConnections: Connection[];
  metadataMap: Record<string, NodeMetadata>;
}

export function CanvasApp({ initialNodes, initialConnections, metadataMap: initialMetadata }: CanvasAppProps) {
  const [selectedNode, setSelectedNode] = useState<CanvasNode | undefined>();
  const [nodes, setNodes] = useState<CanvasNode[]>(initialNodes);
  const [connections, setConnections] = useState<Connection[]>(initialConnections);
  const [metadataMap, setMetadataMap] = useState<Record<string, NodeMetadata>>(initialMetadata);
  const [isMutatingNode, setIsMutatingNode] = useState(false);
  const [isResolving, setIsResolving] = useState(false);

  const handleNodeSelect = async (node: CanvasNode | undefined) => {
    setSelectedNode(node);
    
    // Trigger Groq AI analysis when a node is selected
    if (node) {
      try {
        const updatedMetadata = await analyzeNodeContext(node.projectId, node.id);
        setMetadataMap(prev => ({ ...prev, [node.id]: updatedMetadata }));
      } catch (err) {
        console.error("Groq AI Analysis failed:", err);
      }
    }
  };

  const handleNodeMove = (id: string, dx: number, dy: number, startPositions: Record<string, { x: number, y: number }>) => {
    setNodes(prev => prev.map(node => {
      if (node.id !== id) return node;
      const start = startPositions[id] ?? { x: node.positionX, y: node.positionY };
      return {
        ...node,
        positionX: start.x + dx,
        positionY: start.y + dy,
      };
    }));
  };

  const handleAddNode = async () => {
    try {
      setIsMutatingNode(true);
      const result = await createCanvasNodeAction(nodes[0]?.projectId ?? 'wos-mvp', 'Requirement', 'New Requirement');
      setNodes(prev => [...prev, result.node]);
      setMetadataMap(prev => ({ ...prev, [result.node.id]: result.metadata }));
      setSelectedNode(result.node);
    } finally {
      setIsMutatingNode(false);
    }
  };

  const handleDeleteSelected = async () => {
    if (!selectedNode || !window.confirm(`Delete ${selectedNode.title}? This will remove connected lines too.`)) return;
    try {
      setIsMutatingNode(true);
      await deleteCanvasNodeAction(selectedNode.projectId, selectedNode.id);
      setNodes(prev => prev.filter(node => node.id !== selectedNode.id));
      setConnections(prev => prev.filter(conn => conn.sourceNodeId !== selectedNode.id && conn.targetNodeId !== selectedNode.id));
      setMetadataMap(prev => {
        const next = { ...prev };
        delete next[selectedNode.id];
        return next;
      });
      setSelectedNode(undefined);
    } finally {
      setIsMutatingNode(false);
    }
  };

  const handleConnectNodes = async (sourceId: string, targetId: string) => {
    try {
      const result = await createConnectionAction(nodes[0]?.projectId ?? 'wos-mvp', sourceId, targetId);
      setConnections(prev => [...prev, result.connection]);
    } catch (err) {
      console.error("Failed to connect nodes:", err);
    }
  };

  const handleResolveAI = async (nodeId: string, missingComponent: string) => {
    try {
      setIsResolving(true);
      const projectId = nodes[0]?.projectId ?? 'wos-mvp';
      const result = await resolveArchitectureGap(projectId, nodeId, missingComponent);
      
      setNodes(prev => [...prev, result.newNode]);
      setConnections(prev => [...prev, result.newConnection]);
      
      setMetadataMap(prev => ({
        ...prev,
        [nodeId]: result.updatedSourceMetadata,
        [result.newNode.id]: result.newNodeMetadata
      }));
      
    } catch (err) {
      console.error("Failed to resolve gap:", err);
    } finally {
      setIsResolving(false);
    }
  };

  return (
    <>
      <div className="flex-1 relative w-full h-full overflow-hidden">
        <CanvasArea 
          initialNodes={nodes} 
          initialConnections={connections} 
          onNodeSelect={handleNodeSelect}
          onNodeMove={handleNodeMove}
          selectedNodeId={selectedNode?.id}
          metadataMap={metadataMap}
          onConnectNodes={handleConnectNodes}
        />
        <div className="absolute top-5 left-5 flex gap-3">
          <button
            onClick={handleAddNode}
            disabled={isMutatingNode}
            className="flex h-10 items-center gap-2 rounded-xl border border-white/10 apple-glass px-4 text-[13px] font-semibold text-white transition-all hover:bg-white/10 disabled:opacity-50 z-50 shadow-lg hover:scale-[0.98]"
          >
            <span className="material-symbols-outlined text-[18px]">add</span>
            Add Node
          </button>
          {selectedNode && (
            <button
              onClick={handleDeleteSelected}
              disabled={isMutatingNode}
              className="flex h-10 items-center gap-2 rounded-xl border border-red-500/20 bg-red-500/10 apple-glass px-4 text-[13px] font-semibold text-red-400 transition-all hover:bg-red-500/20 disabled:opacity-50 z-50 shadow-lg hover:scale-[0.98]"
            >
              <span className="material-symbols-outlined text-[18px]">delete</span>
              Delete
            </button>
          )}
        </div>
        
        {/* New Bottom Nav placed at bottom center */}
        <BottomNav />

        {/* Intelligence Panel floating over canvas */}
        {selectedNode && (
          <div className="absolute right-0 top-0 h-full z-50 shadow-2xl transition-all duration-300">
            <RightIntelligencePanel 
              selectedNode={selectedNode}
              metadata={metadataMap[selectedNode.id]}
              onResolve={handleResolveAI}
              isResolving={isResolving}
              onClose={() => setSelectedNode(undefined)}
            />
          </div>
        )}
      </div>
    </>
  );
}
