import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth/session";
import { logUsage } from "@/lib/saas/telemetry";
import { searchGenerations } from "@/lib/saas/queries";
import { checkRateLimit } from "@/lib/security/rate-limit";

export async function GET(request: Request) {
  const { user } = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const rateLimit = checkRateLimit(`saas-generations:${user.id}`, 120, 60 * 60 * 1000);
  if (!rateLimit.allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please try again later." },
      { status: 429, headers: { "Retry-After": String(rateLimit.retryAfterSeconds) } },
    );
  }

  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q") ?? "";
  const requestedLimit = Number(searchParams.get("limit") ?? 50);
  const limit = Number.isFinite(requestedLimit)
    ? Math.min(Math.max(Math.floor(requestedLimit), 1), 100)
    : 50;

  const generations = await searchGenerations(user.id, q, limit);

  if (q.trim()) {
    await logUsage({
      userId: user.id,
      action: "search",
      metadata: { queryLength: q.trim().length, resultCount: generations.length },
    });
  }

  return NextResponse.json({ generations });
}
