import { NextResponse } from "next/server";
import { isOpenRouterModelKey } from "@/lib/ai/models";
import { persistGeneration } from "@/lib/ai/persist-generation";
import { getSessionUser } from "@/lib/auth/session";
import { checkRateLimit } from "@/lib/security/rate-limit";
import type { AiGenerateError, AiGenerateRequest, AiGenerateResponse } from "@/types/ai-generate";
import { generateLinkedInPostWithAi } from "@/lib/ai/generate-linkedin-post";
import { generateDemoPost } from "@/lib/linkedin-demo-generator";
const MAX_TOPIC_LENGTH = 280;
export async function POST(request: Request) {
  const { user } = await getSessionUser();
  if (!user) return NextResponse.json<AiGenerateError>({ error: "Sign in to generate content." }, { status: 401 });
  const rateLimit = checkRateLimit(`ai-generate:${user.id}`, 10, 60 * 60 * 1000);
  let body: AiGenerateRequest;
  try { body = (await request.json()) as AiGenerateRequest; }
  catch { return NextResponse.json<AiGenerateError>({ error: "Invalid JSON body." }, { status: 400 }); }
  const topic = body.topic?.trim(); const modelKey = body.model;
  if (!topic) return NextResponse.json<AiGenerateError>({ error: "Topic is required." }, { status: 400 });
  if (topic.length > MAX_TOPIC_LENGTH) return NextResponse.json<AiGenerateError>({ error: `Topic must be ${MAX_TOPIC_LENGTH} characters or fewer.` }, { status: 400 });
  if (!modelKey || !isOpenRouterModelKey(modelKey)) return NextResponse.json<AiGenerateError>({ error: "A valid model selection is required (deepseek, mistral, or llama)." }, { status: 400 });
  const post = rateLimit.allowed ? await generateLinkedInPostWithAi(topic).catch(() => generateDemoPost(topic)) : generateDemoPost(topic);
  const model = rateLimit.allowed ? "provider-chain" : "template-fallback";
  const generationId = await persistGeneration({ userId: user.id, topic, post, modelKey, resolvedModel: model, tokensUsed: null }).catch(() => crypto.randomUUID());
  return NextResponse.json<AiGenerateResponse>({ post, generationId, model });
}
