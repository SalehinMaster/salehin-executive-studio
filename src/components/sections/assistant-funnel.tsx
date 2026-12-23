"use client";
import Link from "next/link";
import { useState } from "react";
import { FadeIn } from "@/components/ui/fade-in";
const answers: Record<string,string> = {
  headline: "Lead with who you help and the outcome, then your role. Try the free Profile Score tool for options.",
  cost: "Start with a narrow profile scope before a retainer. See our ghostwriting cost guide and pricing page.",
  post: "Post judgement, not noise: one decision, one lesson, one proof point each week. Approve every draft before publishing.",
};
export function AssistantFunnel() {
  const [count, setCount] = useState(0); const [reply, setReply] = useState("");
  const ask = (key: string) => { if (count >= 3) { setReply("You have used 3 free questions. Create a free account to continue with a daily limit, or request a free short observation."); return; } setCount(count+1); setReply(answers[key]); };
  return (
    <section className="mx-auto max-w-5xl px-6 py-16"><FadeIn>
      <p className="text-sm font-semibold uppercase tracking-widest text-secondary">AI Assistant</p>
      <h2 className="mt-3 font-display text-3xl text-foreground">Ask 3 free questions. Then register to continue.</h2>
      <p className="mt-3 text-muted">Free: 3 questions without registration. Registered: limited free answers per day (rate limit protects quality and cost). Answers are illustrative guidance, not guarantees.</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <button className="rounded-full border border-border px-4 py-2" onClick={()=>ask("headline")}>How should my headline read?</button>
        <button className="rounded-full border border-border px-4 py-2" onClick={()=>ask("cost")}>What does ghostwriting cost?</button>
        <button className="rounded-full border border-border px-4 py-2" onClick={()=>ask("post")}>What should a CEO post?</button>
      </div>
      {reply && <div className="demo-service-card mt-6 rounded-3xl p-6 text-muted"><p>{reply}</p><p className="mt-4 text-sm">Free questions used: {Math.min(count,3)}/3 · <Link className="text-secondary underline" href="/signup">Create free account</Link> · <Link className="text-secondary underline" href="/contact">Free short observation</Link></p></div>}
    </FadeIn></section>
  );
}
