"use client";

import { useCallback, useState } from "react";
import { useAuth } from "@/components/auth/auth-provider";
import { writeLocalHistory } from "@/lib/local-generation-history";
import type { OpenRouterModelKey } from "@/lib/ai/models";
import type {
  AiToolId,
  AiToolOutputMap,
  AiToolsGenerateError,
  AiToolsGenerateRequest,
  AiToolsGenerateResponse,
} from "@/types/ai-tools";

export function useAiToolGenerate<T extends AiToolId>(tool: T) {
  const { user } = useAuth();
  const [output, setOutput] = useState<AiToolOutputMap[T] | null>(null);
  const [generationId, setGenerationId] = useState<string | null>(null);
  const [lastModel, setLastModel] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const generate = useCallback(
    async (payload: Record<string, unknown> & { model: OpenRouterModelKey }) => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch("/api/ai/tools", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ tool, ...payload } as AiToolsGenerateRequest),
        });

        const data = (await response.json()) as AiToolsGenerateResponse<T> | AiToolsGenerateError;

        if (!response.ok) {
          setError("error" in data ? data.error : "Generation failed.");
          return null;
        }

        const success = data as AiToolsGenerateResponse<T>;
        setOutput(success.output);
        if (user?.id) { const topic=String(payload.topic||payload.role||payload.content||tool); writeLocalHistory(user.id,{topic,generated_content:JSON.stringify(success.output),tool_type:tool,model:success.model}); }
        setGenerationId(success.generationId);
        setLastModel(success.model);
        return success.output;
      } catch {
        setError("Network error. Please try again.");
        return null;
      } finally {
        setLoading(false);
      }
    },
    [tool,user?.id],
  );

  const reset = useCallback(() => {
    setOutput(null);
    setGenerationId(null);
    setLastModel(null);
    setError(null);
  }, []);

  return { output, generationId, lastModel, error, loading, generate, reset, setError };
}
