"use server";

import { revalidatePath } from "next/cache";
import { AIRecommendationRepository } from "../repositories";

export async function updateRecommendationStatusAction(projectId: string, recommendationId: string, status: "Accepted" | "Dismissed") {
  const recommendation = await AIRecommendationRepository.findById(recommendationId);
  if (!recommendation || recommendation.projectId !== projectId) {
    throw new Error("Recommendation not found");
  }

  await AIRecommendationRepository.save({
    ...recommendation,
    status,
    updatedAt: new Date().toISOString(),
  });

  revalidatePath(`/projects/${projectId}/ai`);
}
