"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { updateRecommendationStatusAction } from "../../server/actions/recommendationActions";

interface AICopilotActionsProps {
  projectId: string;
  recommendationId: string;
}

export function AICopilotActions({ projectId, recommendationId }: AICopilotActionsProps) {
  const router = useRouter();
  const [isPending, setIsPending] = useState(false);

  async function update(status: "Accepted" | "Dismissed") {
    setIsPending(true);
    try {
      await updateRecommendationStatusAction(projectId, recommendationId, status);
      router.refresh();
    } finally {
      setIsPending(false);
    }
  }

  return (
    <div className="flex gap-2 mt-4">
      <button
        onClick={() => update("Accepted")}
        disabled={isPending}
        className="px-4 py-2 bg-white/[0.05] border border-white/[0.05] text-white text-[12px] font-medium rounded-lg hover:bg-white/10 transition-colors disabled:opacity-50"
      >
        Accept
      </button>
      <button
        onClick={() => update("Dismissed")}
        disabled={isPending}
        className="px-4 py-2 border border-white/[0.05] text-[#888] text-[12px] font-medium rounded-lg hover:text-white hover:bg-white/[0.02] transition-colors disabled:opacity-50"
      >
        Dismiss
      </button>
    </div>
  );
}

interface RunAnalysisButtonProps {
  projectId: string;
}

export function RunAnalysisButton({ projectId }: RunAnalysisButtonProps) {
  const [summary, setSummary] = useState<string | null>(null);
  const [health, setHealth] = useState<number | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function run() {
    setIsRunning(true);
    setError(null);
    try {
      const response = await fetch(`/api/projects/${projectId}/ai/summarize`, { method: "POST" });
      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.message || "Analysis failed");
      }
      setSummary(data.summary);
      setHealth(data.calculatedHealth);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Analysis failed");
    } finally {
      setIsRunning(false);
    }
  }

  return (
    <div className="flex flex-col items-end gap-2">
      <button
        onClick={run}
        disabled={isRunning}
        className="px-4 py-2 bg-white text-black text-[13px] font-medium rounded-lg hover:bg-white/90 transition-colors disabled:opacity-50 shadow-lg"
      >
        {isRunning ? "Analyzing..." : "Run Analysis"}
      </button>
      {(summary || error) && (
        <div className="max-w-md rounded-lg border border-white/[0.1] bg-[#18181A] p-4 shadow-xl backdrop-blur-xl text-left text-[12px] text-[#888]">
          {error ? <span className="text-system-red">{error}</span> : <span><strong className="text-white font-medium">Health {health}%:</strong> {summary}</span>}
        </div>
      )}
    </div>
  );
}
