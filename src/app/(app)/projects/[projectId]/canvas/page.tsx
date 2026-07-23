import React from 'react';
import { NodeRepository, ConnectionRepository, MetadataRepository } from '@/server/repositories';
import { CanvasApp } from '@/components/canvas/CanvasApp';
import { NodeMetadata } from '@/types';

export default async function CanvasPage({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  const { projectId } = await params;
  
  const nodes = await NodeRepository.findByProjectId(projectId);
  const connections = await ConnectionRepository.findByProjectId(projectId);
  
  // Fetch metadata for all nodes efficiently
  const metadataMap: Record<string, NodeMetadata> = {};
  await Promise.all(
    nodes.map(async (node) => {
      const metadata = await MetadataRepository.findByNodeId(node.id);
      if (metadata) {
        metadataMap[node.id] = metadata;
      }
    })
  );

  return (
    <div className="flex h-full w-full">
      <CanvasApp 
        initialNodes={nodes} 
        initialConnections={connections} 
        metadataMap={metadataMap} 
      />
    </div>
  );
}
