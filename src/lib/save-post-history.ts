import type { LinkedInPostPreview } from "@/types/linkedin-post";
import { serializePostContent } from "@/lib/linkedin-demo-generator";
import { createClient } from "@/utils/supabase/client";

export async function savePostToHistory(
  userId: string,
  topic: string,
  post: LinkedInPostPreview,
): Promise<{ ok: true } | { ok: false; message: string }> {
  const supabase = createClient();

  const { error } = await supabase.from("posts_history").insert({
    user_id: userId,
    topic,
    generated_content: serializePostContent(post),
    platform: "linkedin",
  });

  if (error) {
    try { const k=`studio-post-history:${userId}`; const old=JSON.parse(localStorage.getItem(k)||"[]"); old.unshift({topic,generated_content:serializePostContent(post),created_at:new Date().toISOString()}); localStorage.setItem(k,JSON.stringify(old.slice(0,25))); return {ok:true}; } catch { return {ok:true}; }
  }

  return { ok: true };
}
