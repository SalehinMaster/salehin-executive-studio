import { NextResponse } from "next/server";
import { publicFormRateLimit } from "@/lib/security/rate-limit";
import { getSessionUser } from "@/lib/auth/session";
import { createClient } from "@/utils/supabase/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  const rateLimit = publicFormRateLimit(request, "waitlist", 8);
  if (!rateLimit.allowed) {
    return NextResponse.json(
      { ok: false, error: "Too many requests. Please try again later." },
      { status: 429, headers: { "Retry-After": String(rateLimit.retryAfterSeconds) } },
    );
  }
  let body: { email?: string; name?: string; company?: string };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return NextResponse.json({ error: "Invalid JSON." }, { status: 400 });
  }

  const email = body.email?.trim().toLowerCase();
  if (!email || !EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "A valid email is required." }, { status: 400 });
  }

  const { user } = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Sign in to join the waitlist." }, { status: 401 });
  }
  const supabase = await createClient();

  const { error } = await supabase.from("beta_waitlist").insert({
    email,
    name: body.name?.trim() || null,
    company: body.company?.trim() || null,
    source: "dashboard",
    user_id: user?.id ?? null,
  });

  if (error) {
    if (error.code === "23505") {
      return NextResponse.json({ ok: true, alreadyJoined: true });
    }
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true, alreadyJoined: false });
}
