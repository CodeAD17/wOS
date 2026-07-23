"use server";

import { randomUUID } from "crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { CanvasRepository, MetadataRepository, NodeRepository, ProjectRepository } from "../repositories";
import { Canvas, CanvasNode, NodeMetadata, Project } from "../../types";

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 48);
}

function valueFromForm(formData: FormData, key: string, fallback: string) {
  const value = formData.get(key);
  return typeof value === "string" && value.trim() ? value.trim() : fallback;
}

export async function createProjectAction(formData: FormData) {
  const name = valueFromForm(formData, "name", "Untitled Client System");
  const clientName = valueFromForm(formData, "clientName", "New Client");
  const now = new Date().toISOString();
  const projectId = `${slugify(name) || "project"}-${randomUUID().slice(0, 6)}`;

  const project: Project = {
    id: projectId,
    name,
    clientName,
    currentPhase: "Phase 1: Discovery",
    status: "Discovery",
    startDate: now.slice(0, 10),
    health: {
      scopeClarity: 18,
      architectureHealth: 42,
      riskLevel: "Medium",
      timelineConfidence: "Needs Discovery",
      deliveryReadiness: 12,
      pendingDecisions: 3,
      estCost: 0,
      engineeringHours: 0,
    },
  };

  const canvas: Canvas = {
    id: `canvas-${randomUUID().slice(0, 8)}`,
    projectId,
    name: "Initial Scope",
    version: 1,
    isCurrent: true,
    createdAt: now,
    updatedAt: now,
  };

  const firstNode: CanvasNode = {
    id: `node-${randomUUID().slice(0, 8)}`,
    projectId,
    type: "Discovery",
    title: "Product Vision",
    description: "Capture the business goal, target user, launch scope, and success metric.",
    positionX: 80,
    positionY: 180,
    width: 260,
    height: 116,
    complexity: "Low Cplx",
    riskLevel: "Medium",
    status: "Draft",
    icon: "flag",
    createdAt: now,
    updatedAt: now,
  };

  const metadata: NodeMetadata = {
    name: firstNode.title,
    score: 38,
    role: "Discovery Anchor",
    risks: "Project scope is not validated yet. Complete discovery before proposal generation.",
    missingComponents: ["Target Audience", "Launch Scope", "Success Metric"],
    recommendedStep: "Complete Discovery Intake",
    costImpact: "TBD",
    timelineImpact: "TBD",
    details: "Initial node created so every new project starts with a visible scope anchor.",
    dependencies: [],
    businessReadiness: "18%",
  };

  await ProjectRepository.save(project);
  await CanvasRepository.save(canvas);
  await NodeRepository.save(firstNode);
  await MetadataRepository.save(firstNode.id, metadata);

  revalidatePath("/");
  revalidatePath("/projects");
  redirect(`/projects/${projectId}`);
}

