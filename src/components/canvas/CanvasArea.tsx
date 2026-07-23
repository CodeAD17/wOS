"use client";

import React, { useState, useCallback } from 'react';
import { CanvasNode, Connection, NodeMetadata } from '../../types';
import { NodeComponent } from './NodeComponent';

interface CanvasAreaProps {
  initialNodes: CanvasNode[];
  initialConnections: Connection[];
  onNodeSelect: (node: CanvasNode | undefined) => void;
  onNodeMove: (id: string, dx: number, dy: number, startPositions: Record<string, { x: number, y: number }>) => void;
  selectedNodeId?: string;
  metadataMap?: Record<string, NodeMetadata>;
  onConnectNodes?: (sourceId: string, targetId: string) => void;
}

export function CanvasArea({ initialNodes, initialConnections, onNodeSelect, onNodeMove, selectedNodeId, metadataMap, onConnectNodes }: CanvasAreaProps) {
  const nodes = initialNodes;
  const canvasRef = React.useRef<HTMLDivElement>(null);
  const [dragStartPositions, setDragStartPositions] = useState<Record<string, { x: number, y: number }>>({});
  
  // Zoom & Pan state
  const [scale, setScale] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [drawingConnection, setDrawingConnection] = useState<{sourceId: string, endPoint: {x: number, y: number}} | null>(null);

  const handleConnectStart = useCallback((id: string) => {
    const node = nodes.find(n => n.id === id);
    if (!node) return;
    
    setDrawingConnection({
      sourceId: id,
      endPoint: { x: node.positionX + node.width, y: node.positionY + node.height / 2 }
    });
    
    const handleMouseMove = (e: MouseEvent) => {
      if (!canvasRef.current) return;
      const rect = canvasRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left - pan.x) / scale;
      const y = (e.clientY - rect.top - pan.y) / scale;
      setDrawingConnection(prev => prev ? { ...prev, endPoint: { x, y } } : null);
    };
    
    const handleMouseUp = () => {
      setDrawingConnection(null);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
  }, [nodes, pan, scale]);

  const handleConnectDrop = useCallback((targetId: string) => {
    if (drawingConnection && drawingConnection.sourceId !== targetId) {
      if (onConnectNodes) {
        onConnectNodes(drawingConnection.sourceId, targetId);
      }
    }
  }, [drawingConnection, onConnectNodes]);

  const handleNodeMove = useCallback((id: string, dx: number, dy: number) => {
    const node = initialNodes.find(item => item.id === id);
    if (!node) return;

    const startPos = dragStartPositions[id] || { x: node.positionX, y: node.positionY };
    const nextStartPositions = dragStartPositions[id]
      ? dragStartPositions
      : { ...dragStartPositions, [id]: startPos };

    if (!dragStartPositions[id]) {
      setDragStartPositions(nextStartPositions);
    }

    onNodeMove(id, dx, dy, nextStartPositions);
  }, [dragStartPositions, initialNodes, onNodeMove]);

  const handleMouseUpGlobal = useCallback(() => {
    // Reset drag start positions when mouse is released
    setDragStartPositions({});
  }, []);

  React.useEffect(() => {
    window.addEventListener('mouseup', handleMouseUpGlobal);
    return () => window.removeEventListener('mouseup', handleMouseUpGlobal);
  }, [handleMouseUpGlobal]);

  const handleBackgroundMouseDown = (e: React.MouseEvent) => {
    if (e.target !== e.currentTarget) return;
    onNodeSelect(undefined);

    const startX = e.clientX - pan.x;
    const startY = e.clientY - pan.y;

    const handleMouseMove = (moveEvent: MouseEvent) => {
      setPan({
        x: moveEvent.clientX - startX,
        y: moveEvent.clientY - startY
      });
    };

    const handleMouseUp = () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
  };

  const handleWheel = useCallback((e: React.WheelEvent) => {
    // If ctrlKey or metaKey is pressed, zoom (pinch on trackpad or ctrl+scroll)
    if (e.ctrlKey || e.metaKey) {
      const zoomSensitivity = 0.005;
      const delta = -e.deltaY * zoomSensitivity;
      const newScale = Math.min(Math.max(0.15, scale + delta), 4);
      
      const rect = e.currentTarget.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;
      
      const dx = (mouseX - pan.x) * (newScale / scale - 1);
      const dy = (mouseY - pan.y) * (newScale / scale - 1);
      
      setScale(newScale);
      setPan(prev => ({ x: prev.x - dx, y: prev.y - dy }));
    } else {
      // Otherwise, pan (standard scroll on trackpad or mouse wheel)
      setPan(prev => ({ x: prev.x - e.deltaX, y: prev.y - e.deltaY }));
    }
  }, [scale, pan]);

  const renderConnections = () => {
    return initialConnections.map(conn => {
      const source = nodes.find(n => n.id === conn.sourceNodeId);
      const target = nodes.find(n => n.id === conn.targetNodeId);
      if (!source || !target) return null;

      // Calculate center points
      const startX = source.positionX + source.width;
      const startY = source.positionY + source.height / 2;
      const endX = target.positionX;
      const endY = target.positionY + target.height / 2;
      
      // Control points for bezier curve
      const cp1x = startX + Math.abs(endX - startX) / 2;
      const cp1y = startY;
      const cp2x = endX - Math.abs(endX - startX) / 2;
      const cp2y = endY;
      
      const d = `M ${startX} ${startY} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${endX} ${endY}`;
      const midX = (startX + endX) / 2;
      const midY = (startY + endY) / 2;

      return (
        <g key={conn.id}>
          <path
            d={d}
            fill="none"
            stroke="rgba(255, 255, 255, 0.18)"
            strokeWidth="1.5"
            className="transition-all duration-75"
          />
          {conn.label && (
            <g transform={`translate(${midX}, ${midY})`}>
              <rect
                x="-24"
                y="-10"
                width="48"
                height="20"
                rx="10"
                fill="var(--color-surface-variant)"
                stroke="var(--color-outline-variant)"
              />
              <text
                x="0"
                y="3"
                textAnchor="middle"
                fill="var(--color-on-surface-variant)"
                fontSize="10"
                fontFamily="var(--font-tech)"
                className="select-none"
              >
                {conn.label}
              </text>
            </g>
          )}
        </g>
      );
    });
  };

  const renderTempConnection = () => {
    if (!drawingConnection) return null;
    const source = nodes.find(n => n.id === drawingConnection.sourceId);
    if (!source) return null;
    
    const startX = source.positionX + source.width;
    const startY = source.positionY + source.height / 2;
    const endX = drawingConnection.endPoint.x;
    const endY = drawingConnection.endPoint.y;
    
    const cp1x = startX + Math.abs(endX - startX) / 2;
    const cp1y = startY;
    const cp2x = endX - Math.abs(endX - startX) / 2;
    const cp2y = endY;
    
    const d = `M ${startX} ${startY} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${endX} ${endY}`;
    
    return (
      <path
        d={d}
        fill="none"
        stroke="rgba(255, 255, 255, 0.4)"
        strokeWidth="2"
        strokeDasharray="4 4"
        className="pointer-events-none"
      />
    );
  };

  return (
    <div 
      ref={canvasRef}
      className="w-full h-full relative overflow-hidden" 
      onMouseDown={handleBackgroundMouseDown}
      onWheel={handleWheel}
      style={{
        backgroundImage: [
          "radial-gradient(circle at 2px 2px, rgba(255, 255, 255, 0.065) 1px, transparent 0)"
        ].join(", "),
        backgroundSize: `${24 * scale}px ${24 * scale}px`,
        backgroundPosition: `${pan.x}px ${pan.y}px`,
      }}
    >
      <div 
        className="absolute origin-top-left"
        style={{
          transform: `translate(${pan.x}px, ${pan.y}px) scale(${scale})`,
          width: '100%',
          height: '100%',
        }}
      >
        <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ overflow: 'visible' }}>
          {renderConnections()}
          {renderTempConnection()}
        </svg>
      
      {nodes.map(node => (
        <NodeComponent
          key={node.id}
          node={node}
          isSelected={node.id === selectedNodeId}
          hasWarning={(metadataMap?.[node.id]?.missingComponents?.length ?? 0) > 0}
          onSelect={onNodeSelect}
          onMove={handleNodeMove}
          scale={scale}
          onConnectStart={handleConnectStart}
          onConnectDrop={handleConnectDrop}
        />
      ))}
      </div>
    </div>
  );
}
