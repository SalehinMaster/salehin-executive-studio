"use client";
import { useState } from "react";
import Link from "next/link";
import { Play } from "lucide-react";
import { FadeIn } from "@/components/ui/fade-in";
const videos=[
 {title:"Profile before / after",youtubeId:"f3edN4LWEaU",poster:"/sample-profile-before-after.svg"},
 {title:"Executive post demo",youtubeId:"ZLPhfSxCor8",poster:"/sample-executive-post.svg"},
 {title:"Calendar + approval",youtubeId:"Et6U-1Y5d14",poster:"/sample-calendar-approval.svg"},
 {title:"Approval workflow",youtubeId:"eQzfOgDPurk",poster:"/sample-approval-workflow.svg"},
 {title:"Our work map",youtubeId:"7wsHMFWNl-Y",poster:"/sample-work-map.svg"},
];
export function SampleVideos(){
 const [playing,setPlaying]=useState<string|null>(null);
 return(<section className="content-auto mx-auto max-w-6xl px-6 py-16"><FadeIn><p className="text-sm font-semibold uppercase tracking-widest text-secondary">Sample videos</p><h2 className="mt-3 font-display text-3xl text-foreground">See the work before you buy</h2><p className="mt-3 text-muted">Illustrative demos — not client work or results. Press play on any demo.</p></FadeIn><div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{videos.map((v,i)=>(<FadeIn key={v.title} delay={i*0.05} className="h-full"><figure className="demo-service-card h-full overflow-hidden rounded-3xl">{playing===v.youtubeId?(<iframe src={`https://www.youtube-nocookie.com/embed/${v.youtubeId}?rel=0&autoplay=1`} title={`${v.title} sample demo video`} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen className="aspect-video w-full bg-background" />):(<button type="button" onClick={()=>setPlaying(v.youtubeId)} aria-label={`Play ${v.title} sample demo video`} className="group relative block aspect-video w-full overflow-hidden bg-background text-left">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={v.poster} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover opacity-90 transition duration-500 group-hover:scale-[1.02] group-hover:opacity-100" /><span className="absolute inset-0 grid place-items-center bg-background/20"><span className="grid size-14 place-items-center rounded-full border border-secondary/50 bg-background/85 shadow-[0_0_32px_rgba(6,182,212,.35)] backdrop-blur"><Play className="ml-1 size-6 fill-current text-secondary" aria-hidden /></span></span></button>)}<figcaption className="p-4 text-sm text-muted">{v.title} · Sample demo</figcaption></figure></FadeIn>))}</div><p className="mt-6 text-sm text-muted">Read: <Link className="text-secondary underline" href="/blog/how-much-does-linkedin-ghostwriting-cost">ghostwriting cost guide</Link> · <Link className="text-secondary underline" href="/portfolio">sample work</Link></p></section>);
}
