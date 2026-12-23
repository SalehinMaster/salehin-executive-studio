"use client";
import Link from "next/link";
import { useMemo, useState } from "react";

export default function ProfileScorePage() {
  const [role, setRole] = useState(""); const [audience, setAudience] = useState("");
  const [outcome, setOutcome] = useState(""); const [headline, setHeadline] = useState("");
  const score = useMemo(() => {
    let n = 20;
    if (headline.length > 40) n += 20; if (/help|building|focused|investor|ceo|founder/i.test(headline)) n += 20;
    if (audience) n += 15; if (outcome) n += 15; if (role) n += 10;
    return Math.min(n, 100);
  }, [role, audience, outcome, headline]);
  const options = audience && outcome ? [
    `Helping ${audience} ${outcome} | ${role || "Founder"}`,
    `${role || "Founder"} focused on ${outcome} for ${audience}`,
    `Building trust with ${audience} through clear judgement | ${role || "CEO"}`,
  ] : [];
  const input = "w-full rounded-xl border border-border bg-surface/80 px-4 py-3 text-foreground";
  return (
    <main className="mx-auto max-w-4xl px-6 py-16">
      <p className="text-sm font-semibold uppercase tracking-widest text-secondary">Free tool</p>
      <h1 className="mt-3 font-display text-4xl text-foreground">LinkedIn Profile Score &amp; Headline Tool</h1>
      <p className="mt-4 text-muted">Check whether a visitor understands who you help in seconds. This is an illustrative score, not a guarantee of leads or ranking.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <input className={input} placeholder="Your role (CEO, Founder, Investor)" value={role} onChange={(e)=>setRole(e.target.value)} />
        <input className={input} placeholder="Who you help (owners, clinics, B2B founders)" value={audience} onChange={(e)=>setAudience(e.target.value)} />
        <input className={input} placeholder="Outcome (prepare for succession)" value={outcome} onChange={(e)=>setOutcome(e.target.value)} />
        <input className={input} placeholder="Current headline" value={headline} onChange={(e)=>setHeadline(e.target.value)} />
      </div>
      <div className="demo-service-card mt-8 rounded-3xl p-6">
        <p className="text-sm text-muted">Profile clarity score</p>
        <p className="mt-1 text-5xl font-semibold text-foreground">{score}<span className="text-xl text-muted">/100</span></p>
        {options.length > 0 && <ul className="mt-5 space-y-2 text-muted">{options.map((o)=><li key={o}>• {o}</li>)}</ul>}
        <p className="mt-5 text-sm text-muted">Want a human second look? <Link className="text-secondary underline" href="/contact">Request a free short observation</Link> or read <Link className="text-secondary underline" href="/blog/linkedin-headline-examples-for-ceos">CEO headline examples</Link>.</p>
      </div>
    </main>
  );
}
