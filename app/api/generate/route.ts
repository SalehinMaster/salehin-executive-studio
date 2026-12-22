import { NextResponse } from "next/server";
import {
  generateLinkedInPostWithAi,
  isAiConfigured,
} from "@/lib/ai/generate-linkedin-post";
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
  if (!rateLimit.allowed) {
    return NextResponse.json<GeneratePostError>(
      { error: "Too many requests. Please try again later." },
      { status: 429, headers: { "Retry-After": String(rateLimit.retryAfterSeconds) } },
    );
  }

  if (!isAiConfigured()) {
    return NextResponse.json<GeneratePostError>(
      { error: "AI generation is temporarily unavailable." },
      { status: 503 },
    );
  }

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

  try {
    const post = await generateLinkedInPostWithAi(topic);

    return NextResponse.json<GeneratePostResponse>({ post });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to generate post.";

    console.error("[api/generate]", message);

    return NextResponse.json<GeneratePostError>(
      { error: "Unable to generate your post right now. Please try again." },
      { status: 502 },
    );
  }
}
