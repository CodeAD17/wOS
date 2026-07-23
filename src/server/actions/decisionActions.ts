"use server";

import { randomUUID } from "crypto";
import { revalidatePath } from "next/cache";
import { DecisionRepository } from "../repositories";
import { Decision } from "../../types";

function field(formData: FormData, name: string, fallback: string) {
  const value = formData.get(name);
  return typeof value === "string" && value.trim() ? value.trim() : fallback;
}

export async function createDecisionAction(projectId: string, formData: FormData) {
  const now = new Date().toISOString();
  const decision: Decision = {
    id: `decision-${randomUUID().slice(0, 8)}`,
    projectId,
    title: field(formData, "title", "Untitled Decision"),
    context: field(formData, "context", "No context supplied."),
    decision: field(formData, "decision", "Pending decision."),
    status: field(formData, "status", "Draft"),
    ownerId: "internal-team",
    createdAt: now,
    updatedAt: now,
  };

  await DecisionRepository.save(decision);
  revalidatePath(`/projects/${projectId}/decisions`);
}

