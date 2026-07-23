"use server";

import { randomUUID } from "crypto";
import { revalidatePath } from "next/cache";
import { CanvasRepository, ConnectionRepository, MetadataRepository, NodeRepository } from "../repositories";
import { CanvasNode, Connection, NodeMetadata } from "../../types";

function nodeIcon(type: string) {
  const value = type.toLowerCase();
  if (value.includes("auth")) return "security";
  if (value.includes("database")) return "database";
  if (value.includes("payment")) return "payments";
  if (value.includes("api")) return "api";
  if (value.includes("ai")) return "auto_awesome";
  if (value.includes("deployment")) return "rocket_launch";
  return "deployed_code";
}

export async function createCanvasNodeAction(projectId: string, type = "Requirement", title = "New Requirement") {
  const now = new Date().toISOString();
  const nodeId = `node-${randomUUID().slice(0, 8)}`;
  const existingNodes = await NodeRepository.findByProjectId(projectId);

  const node: CanvasNode = {
    id: nodeId,
    projectId,
    type,
    title,
    positionX: 120 + existingNodes.length * 36,
    positionY: 160 + existingNodes.length * 28,
    width: 250,
    height: 108,
    complexity: "Med Cplx",
    riskLevel: "Medium",
    status: "Draft",
    icon: nodeIcon(type),
    createdAt: now,
    updatedAt: now,
  };

  const metadata: NodeMetadata = {
    name: title,
    score: 52,
    role: "Scope Component",
    risks: "Newly added scope requires validation before proposal approval.",
    missingComponents: ["Owner", "Acceptance Criteria"],
    recommendedStep: "Define requirements and dependencies",
    costImpact: "TBD",
    timelineImpact: "TBD",
    details: "Manually added canvas node.",
    dependencies: [],
    businessReadiness: "Draft",
  };

  await NodeRepository.save(node);
  await MetadataRepository.save(node.id, metadata);
  revalidatePath(`/projects/${projectId}/canvas`);
  return { node, metadata };
}

export async function deleteCanvasNodeAction(projectId: string, nodeId: string) {
  await NodeRepository.delete(nodeId);
  revalidatePath(`/projects/${projectId}/canvas`);
  return { nodeId };
}

export async function createConnectionAction(projectId: string, sourceNodeId: string, targetNodeId: string) {
  const canvas = await CanvasRepository.findByProjectId(projectId);
  if (!canvas) {
    throw new Error("Canvas not found");
  }

  const now = new Date().toISOString();
  const connection: Connection = {
    id: `conn-${randomUUID().slice(0, 8)}`,
    projectId,
    canvasId: canvas.id,
    sourceNodeId,
    targetNodeId,
    type: "Depends on",
    createdAt: now,
    updatedAt: now,
  };

  await ConnectionRepository.save(connection);
  revalidatePath(`/projects/${projectId}/canvas`);
  return { connection };
}

