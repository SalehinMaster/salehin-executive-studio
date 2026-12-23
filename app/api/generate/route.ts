import { NextResponse } from "next/server";
import {
  generateLinkedInPostWithAi,
  isAiConfigured,
} from "@/lib/ai/generate-linkedin-post";
import { searchRealTime } from "@/lib/ai/tavily";
import { generateDemoPost } from "@/lib/linkedin-demo-generator";
import { getSessionUser } from "@/lib/auth/session";
import { checkRateLimit } from "@/lib/security/rate-limit";
import type {
  GeneratePostError,
  GeneratePostRequest,
  GeneratePostResponse,
} from "@/types/linkedin-post";

const MAX_TOPIC_LENGTH = 280;

export async function POST(request: Request) {
  const { user } = await getSessionUser();

  if (!user) {
    return NextResponse.json<GeneratePostError>(
      { error: "Sign in to generate content." },
      { status: 401 },
    );
  }

const rateLimit = checkRateLimit(`ai-generate:${user.id}`, 10, 60 * 60 * 1000);



  let body: GeneratePostRequest;

  try {
    body = (await request.json()) as GeneratePostRequest;
  } catch {
    return NextResponse.json<GeneratePostError>(
      { error: "Invalid JSON body." },
      { status: 400 },
    );
  }

  const topic = body.topic?.trim();

  if (!topic) {
    return NextResponse.json<GeneratePostError>(
      { error: "Topic is required." },
      { status: 400 },
    );
  }

  if (topic.length > MAX_TOPIC_LENGTH) {
    return NextResponse.json<GeneratePostError>(
      { error: `Topic must be ${MAX_TOPIC_LENGTH} characters or fewer.` },
      { status: 400 },
    );
  }

  const sources = rateLimit.allowed ? await searchRealTime(topic) : [];
  let post;
  try {
    post = rateLimit.allowed ? await generateLinkedInPostWithAi(topic, sources) : generateDemoPost(topic);
  } catch {
    post = generateDemoPost(topic);
  }
  if (sources.length) {
    post = { ...post, body: post.body + "\n\nSources:\n" + sources.map((s) => "- " + s.title + " " + s.url).join("\n") };
  }
  return NextResponse.json<GeneratePostResponse>({ post, sources: sources.map(({title,url})=>({title,url})) });
}
