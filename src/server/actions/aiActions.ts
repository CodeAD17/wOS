"use server";

import { NodeRepository, ConnectionRepository, MetadataRepository, AIRecommendationRepository, CanvasRepository } from '../repositories';
import { CanvasNode, Connection, NodeMetadata, AIRecommendation } from '../../types';
import { randomUUID } from 'crypto';
import { generateGroqCompletion } from '@/lib/ai/groq';

export async function resolveArchitectureGap(
  projectId: string, 
  sourceNodeId: string, 
  missingComponent: string
) {
  // 1. Fetch current data
  const metadata = await MetadataRepository.findByNodeId(sourceNodeId);
  const sourceNode = (await NodeRepository.findByProjectId(projectId)).find(n => n.id === sourceNodeId);
  const canvas = await CanvasRepository.findByProjectId(projectId);

  if (!metadata || !sourceNode || !canvas) {
    throw new Error("Missing required data to resolve gap");
  }

  // 2. Create new Node for the missing component
  const newNodeId = `node-${randomUUID().substring(0, 8)}`;
  
  // Position it to the right of the source node
  const positionX = sourceNode.positionX + sourceNode.width + 100;
  const positionY = sourceNode.positionY;

  let nodeType = "Integration";
  let icon = "extension";
  
  if (missingComponent.toLowerCase().includes('caching') || missingComponent.toLowerCase().includes('redis')) {
    nodeType = "Database";
    icon = "database";
  } else if (missingComponent.toLowerCase().includes('rate limit') || missingComponent.toLowerCase().includes('waf')) {
    nodeType = "Security";
    icon = "security";
  } else if (missingComponent.toLowerCase().includes('dlq')) {
    nodeType = "API";
    icon = "queue";
  }

  const newNode: CanvasNode = {
    id: newNodeId,
    projectId,
    type: nodeType,
    title: missingComponent,
    positionX,
    positionY,
    width: 250,
    height: 100,
    complexity: 'Med Cplx',
    riskLevel: 'Low',
    status: 'Draft',
    icon,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  await NodeRepository.save(newNode);

  // 3. Create Connection
  const newConnection: Connection = {
    id: `conn-${randomUUID().substring(0, 8)}`,
    projectId,
    canvasId: canvas.id,
    sourceNodeId: sourceNodeId,
    targetNodeId: newNodeId,
    type: 'Depends on',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  await ConnectionRepository.save(newConnection);

  // 4. Update source node metadata (remove from missingComponents)
  const updatedMetadata: NodeMetadata = {
    ...metadata,
    missingComponents: metadata.missingComponents.filter(c => c !== missingComponent)
  };
  
  // Create blank metadata for the new node
  const newMetadata: NodeMetadata = {
    name: missingComponent,
    score: 100,
    role: "AI Architect",
    risks: "None identified.",
    missingComponents: [],
    recommendedStep: "Configure node parameters",
    costImpact: "+$0/mo",
    timelineImpact: "+0 Days",
    details: "Node added automatically by AI Copilot.",
    dependencies: [sourceNode.title],
    businessReadiness: "Draft"
  };

  await MetadataRepository.save(sourceNodeId, updatedMetadata);
  await MetadataRepository.save(newNodeId, newMetadata);

  // 5. Create AI Recommendation Log
  const aiRec: AIRecommendation = {
    id: `rec-${randomUUID().substring(0, 8)}`,
    projectId,
    type: 'Architecture Improvement',
    title: `Added ${missingComponent}`,
    summary: `Automatically resolved missing component by adding a new ${nodeType} node.`,
    reasoning: `The ${sourceNode.title} requires a ${missingComponent} to maintain architecture health.`,
    confidence: 95,
    impact: 'Medium',
    status: 'Accepted',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  await AIRecommendationRepository.save(aiRec);

  return {
    newNode,
    newConnection,
    newNodeMetadata: newMetadata,
    updatedSourceMetadata: updatedMetadata
  };
}

export async function analyzeNodeContext(projectId: string, nodeId: string) {
  const allNodes = await NodeRepository.findByProjectId(projectId);
  const connections = (await ConnectionRepository.findByProjectId(projectId)).filter(c => c.canvasId === projectId || true);
  const targetNode = allNodes.find(n => n.id === nodeId);
  const currentMetadata = await MetadataRepository.findByNodeId(nodeId);

  if (!targetNode || !currentMetadata) throw new Error("Node not found");

  const prompt = `
You are a Senior Software Architect AI.
Analyze this specific component within the following software architecture:
Component: ${targetNode.title} (Type: ${targetNode.type})
Current Status: ${targetNode.status}

Architecture Context:
Nodes: ${JSON.stringify(allNodes.map(n => ({ id: n.id, title: n.title, type: n.type })))}
Connections: ${JSON.stringify(connections.map(c => ({ from: c.sourceNodeId, to: c.targetNodeId, type: c.type })))}

Return ONLY a valid JSON object matching this schema:
{
  "score": number (0-100 architecture health),
  "risks": string (short description of current risks, e.g. "Latency spike detected..."),
  "missingComponents": string[] (array of missing dependencies, e.g. ["Rate Limiter", "DLQ"]),
  "recommendedStep": string (actionable next step, e.g. "Implement Caching Layer")
}
`;

  try {
    const response = await generateGroqCompletion({
      model: "llama3-70b-8192", // Fast model for real-time analysis
      messages: [{ role: "user", content: prompt }],
      temperature: 0.1,
    });
    
    // Extract JSON
    const jsonStr = response.replace(/```json/g, '').replace(/```/g, '').trim();
    const result = JSON.parse(jsonStr);

    // Update metadata
    const updatedMetadata = {
      ...currentMetadata,
      score: result.score || currentMetadata.score,
      risks: result.risks || currentMetadata.risks,
      missingComponents: result.missingComponents || currentMetadata.missingComponents,
      recommendedStep: result.recommendedStep || currentMetadata.recommendedStep,
      costImpact: "+$120/mo", // Mocked for UI matching
      timelineImpact: "+2 Days", // Mocked for UI matching
    };

    await MetadataRepository.save(nodeId, updatedMetadata);
    return updatedMetadata;

  } catch (error) {
    console.error("Failed to analyze node with Groq:", error);
    return currentMetadata;
  }
}

