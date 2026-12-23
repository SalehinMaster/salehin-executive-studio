"use client";
import Link from "next/link";
import { FadeIn } from "@/components/ui/fade-in";
const videos=[
 {title:"Profile before / after",youtubeId:"t3p5LR938dw"},
 {title:"Executive post demo",youtubeId:"LKZVEGCKqq4"},
 {title:"Calendar + approval",youtubeId:"vFt_GwKicyo"},
 {title:"Approval workflow",youtubeId:"u6AqDl0Pq2M"},
 {title:"Our work map",youtubeId:"6iuv8NVpq3c"},
];
export function SampleVideos(){return(<section className="mx-auto max-w-6xl px-6 py-16"><FadeIn><p className="text-sm font-semibold uppercase tracking-widest text-secondary">Sample videos</p><h2 className="mt-3 font-display text-3xl text-foreground">See the work before you buy</h2><p className="mt-3 text-muted">Illustrative demos — not client work or results. Press play on any demo.</p></FadeIn><div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{videos.map((v,i)=>(<FadeIn key={v.title} delay={i*0.1} className="h-full"><figure className="demo-service-card h-full overflow-hidden rounded-3xl"><iframe src={`https://www.youtube-nocookie.com/embed/${v.youtubeId}?rel=0`} title={`${v.title} sample demo video`} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen className="aspect-video w-full bg-background" /><figcaption className="p-4 text-sm text-muted">{v.title} · Sample demo</figcaption></figure></FadeIn>))}</div><p className="mt-6 text-sm text-muted">Read: <Link className="text-secondary underline" href="/blog/how-much-does-linkedin-ghostwriting-cost">ghostwriting cost guide</Link> · <Link className="text-secondary underline" href="/portfolio">sample work</Link></p></section>);}
