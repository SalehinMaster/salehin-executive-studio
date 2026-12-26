"use client";

import { useEffect, useRef, useState } from "react";

/* All-services integration (approved demo v8):
   - Main glass card in front/on top, clear, bigger, 4K image.
   - Behind it, 6 glass cards in a round ring, light blur only (never deep).
   - No drawn circles, no shine colour. Navy / purple / cyan unchanged.
   - Existing Executive LinkedIn plan and sections below stay unchanged. */

const orbitCards = [
  { src: "/all-services/service-4k/01-youtube-growth-4k.svg", alt: "YouTube Growth", label: "YouTube Growth", sub: "SEO · Thumbnail" },
  { src: "/all-services/service-4k/02-facebook-instagram-4k.svg", alt: "Facebook and Instagram", label: "Facebook & Instagram", sub: "Page · Reels" },
  { src: "/all-services/service-4k/03-ads-campaigns-4k.svg", alt: "Ads Campaigns", label: "Ads Campaigns", sub: "Meta · Google" },
  { src: "/all-services/service-4k/04-design-4k.svg", alt: "Design", label: "Design", sub: "Logo · Banner · 4K" },
  { src: "/all-services/service-4k/05-video-editing-4k.svg", alt: "Video Editing", label: "Video Editing", sub: "Shorts · Reels" },
  { src: "/all-services/service-4k/06-linkedin-executive-4k.svg", alt: "Executive LinkedIn", label: "Executive LinkedIn", sub: "Profile · Content" },
  { src: "/all-services/hero/linkedin-featured.svg", alt: "LinkedIn Featured", label: "LinkedIn Featured", sub: "Proof · Portfolio" },
];

const services = [
  {
    tag: "01 · YouTube Growth",
    order: "YouTube Growth",
    title: "Make good videos easier to find",
    outcome: "For regular uploaders whose views do not match their effort.",
    bullets: ["Logo first — icon identity", "Banner next — matched to the channel promise", "Searchable title, description and tags", "Thumbnail promise that earns the click", "New channel setup, start to finish"],
    sample: "/all-services/thumbs/01-cooking-sample-v3.svg",
    sampleText: "Work sample: before / after channel packaging — logo, banner, title, tags, thumbnail.",
    price: "10-Video SEO Pack from US$49",
    featured: true,
  },
  {
    tag: "02 · Facebook & Instagram",
    order: "Facebook & Instagram",
    title: "A Page that looks alive",
    outcome: "Setup, content and design in one clear system.",
    bullets: ["Page / profile setup & SEO", "Post and Reel design", "Captions, hashtags, calendar"],
    sample: "/all-services/thumbs/03-travel-sample-v3.svg",
    sampleText: "Work sample: Page cover, About, services and first posts — details checked before posting.",
    price: "Page Setup from US$49",
  },
  {
    tag: "03 · Ads Campaigns",
    order: "Ads Campaigns",
    title: "Ads with a clear structure",
    outcome: "Facebook, Instagram and Google — set up properly.",
    bullets: ["Audience and creative direction", "Campaign setup and reporting", "Partner access only, never your password"],
    sample: "/all-services/thumbs/05-finance-sample-v3.svg",
    sampleText: "Work sample: audience, creative, landing page and retargeting map in one view. Ad spend is paid by you directly.",
    price: "Setup from US$75",
  },
  {
    tag: "04 · Design",
    order: "Design",
    title: "An identity people remember",
    outcome: "Logo, banner and thumbnails that match each other.",
    bullets: ["Icon logo and channel banner", "Thumbnail and carousel design", "2D / 3D / 4K by position and need"],
    sample: "/all-services/thumbs/09-gardening-sample-v3.svg",
    sampleText: "Work sample: icon logo, banner and thumbnail designed as one identity.",
    price: "Identity Kit from US$29",
  },
  {
    tag: "05 · Video Editing",
    order: "Video Editing",
    title: "Shorts that stop the scroll",
    outcome: "A strong first two seconds, then clear captions.",
    bullets: ["Shorts and Reels editing", "Word-by-word captions", "One video repurposed into many posts"],
    sample: "/all-services/thumbs/10-pets-sample-v3.svg",
    sampleText: "Work sample: first-2-second hook, word captions and one clear next step.",
    price: "Shorts Pack from US$49",
  },
  {
    tag: "06 · Executive LinkedIn",
    order: "Executive LinkedIn",
    title: "Executive Branding — LinkedIn",
    outcome: "Approval-ready visibility for busy leaders. Existing LinkedIn plan and work continue unchanged.",
    bullets: ["Executive profile positioning", "Approval-ready content", "Private, confidential, human-reviewed"],
    sample: "/all-services/thumbs/20-coaching-sample-v3.svg",
    sampleText: "Work sample: positioning, banner and approval-ready content pillars.",
    price: "Profile Starter from US$99 / BDT 7,500",
    featured: true,
  },
];

const ytSamples: Array<[string, string]> = [
  ["01-cooking", "Cooking"], ["02-fitness", "Fitness"], ["03-travel", "Travel"], ["04-author", "Author"],
  ["05-finance", "Finance"], ["06-diy-woodwork", "DIY Woodwork"], ["07-beauty", "Beauty"], ["08-tech", "Tech"],
  ["09-gardening", "Gardening"], ["10-pets", "Pets"], ["11-real-estate", "Real Estate"], ["12-music", "Music"],
  ["13-education", "Education"], ["14-photography", "Photography"], ["15-parenting", "Parenting"], ["16-crafts", "Crafts"],
  ["17-cars", "Cars"], ["18-fishing", "Fishing"], ["19-bookkeeping", "Bookkeeping"], ["20-coaching", "Coaching"],
];
const featuredSamples = new Set(["01-cooking", "03-travel", "05-finance", "09-gardening", "10-pets", "20-coaching"]);
const extraSamples = [
  ["facebook", "Facebook & Instagram", "Page Makeover — Before / After", "Cover · About · Services · First posts", "linear-gradient(135deg,#1d4ed8,#7c3aed)"],
  ["ads", "Ads Campaigns", "Meta Ads Funnel Map", "Audience · Creative · Landing · Retargeting", "linear-gradient(135deg,#0891b2,#1d4ed8)"],
  ["design", "Design", "Logo + Banner Identity Kit", "Icon logo · Banner · About", "linear-gradient(135deg,#7c3aed,#db2777)"],
  ["video", "Video Editing", "Shorts Hook + Captions", "First 2 seconds · Word captions", "linear-gradient(135deg,#0891b2,#059669)"],
  ["linkedin", "LinkedIn", "Executive Profile Sample", "Positioning · Banner · Content pillars", "linear-gradient(135deg,#0a66c2,#7c3aed)"],
] as const;
const cats = [
  ["all", "All"], ["youtube", "YouTube"], ["facebook", "Facebook & Instagram"],
  ["ads", "Ads"], ["design", "Design"], ["video", "Video"], ["linkedin", "LinkedIn"],
] as const;

const orderHref = (service: string, pkg: string) =>
  `/contact?service=${encodeURIComponent(service)}&package=${encodeURIComponent(pkg)}#scheduling`;
const orderBtn =
  "mt-4 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 px-5 py-2.5 text-sm font-bold text-white shadow-[0_10px_30px_rgba(124,58,237,.27)] transition hover:-translate-y-0.5";

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function GlassOrbit() {
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const offsetRef = useRef(0);
  const animRef = useRef<number | null>(null);
  const pausedRef = useRef(false);
  const [main, setMain] = useState(0);
  const N = orbitCards.length;
  const STEP = 360 / N;

  useEffect(() => {
    const draw = () => {
      const stage = stageRef.current;
      if (!stage) return;
      const W = stage.clientWidth;
      const H = stage.clientHeight;
      const rx = Math.min(W * 0.4, 252);
      const ry = Math.min(H * 0.295, 165);
      cardRefs.current.forEach((c, i) => {
        if (!c) return;
        // phi 0 = MAIN (front, top layer, clear). Increasing phi travels round:
        // main -> right side -> up -> top back -> left side -> down -> main again.
        const phi = (i * STEP + offsetRef.current) % 360;
        const rad = (phi * Math.PI) / 180;
        const d = phi > 180 ? 360 - phi : phi;
        const t = Math.max(0, 1 - d / 165);
        const x = Math.sin(rad) * rx;
        const y = Math.cos(rad) * ry * (1 - 0.55 * t) + 6;
        const scale = 0.48 + 0.52 * Math.pow(t, 1.3);
        const rotY = Math.sin(rad) * -14 * (1 - t);
        c.style.transform = `translate(-50%,-50%) translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotateY(${rotY.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
        c.style.opacity = (0.62 + 0.38 * Math.pow(t, 1.3)).toFixed(3);
        // Back 6: light blur only (max 0.8px), still readable. Main: no filter, fully clear.
        c.style.filter =
          t > 0.92
            ? "none"
            : `blur(${((1 - t) * 0.8).toFixed(2)}px) saturate(${(0.9 + 0.1 * t).toFixed(2)}) brightness(${(0.88 + 0.12 * t).toFixed(2)})`;
        c.style.zIndex = String(10 + Math.round(t * 30));
        c.style.boxShadow = t > 0.92 ? "0 30px 80px rgba(0,0,0,.8),0 0 0 1px rgba(103,232,249,.53)" : "0 18px 44px rgba(0,0,0,.67)";
        c.style.pointerEvents = t > 0.25 ? "auto" : "none";
        if (d < STEP / 2) setMain((prev) => (prev === i ? prev : i));
      });
    };
    const animateTo = (to: number, dur: number) => {
      const from = offsetRef.current;
      const t0 = performance.now();
      if (animRef.current) cancelAnimationFrame(animRef.current);
      const frame = (now: number) => {
        const p = Math.min(1, (now - t0) / dur);
        offsetRef.current = from + (to - from) * ease(p);
        draw();
        if (p < 1) animRef.current = requestAnimationFrame(frame);
        else {
          animRef.current = null;
          offsetRef.current = to % 360;
          draw();
        }
      };
      animRef.current = requestAnimationFrame(frame);
    };
    draw();
    const id = window.setInterval(() => {
      if (pausedRef.current || animRef.current) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      animateTo(offsetRef.current + STEP, 1250);
    }, 3000);
    const onResize = () => draw();
    window.addEventListener("resize", onResize);
    const stage = stageRef.current;
    const clickHandlers = cardRefs.current.map((c, i) => {
      const handler = () => {
        const need = ((i * STEP - offsetRef.current) % 360 + 360) % 360;
        if (need) animateTo(offsetRef.current + need, 900 + need * 4);
      };
      c?.addEventListener("click", handler);
      return handler;
    });
    return () => {
      window.clearInterval(id);
      window.removeEventListener("resize", onResize);
      if (animRef.current) cancelAnimationFrame(animRef.current);
      cardRefs.current.forEach((c, i) => c?.removeEventListener("click", clickHandlers[i]));
      void stage;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div>
      <div
        ref={stageRef}
        aria-label="Rotating glass service cards"
        onMouseEnter={() => (pausedRef.current = true)}
        onMouseLeave={() => (pausedRef.current = false)}
        className="relative h-[500px] [perspective:1100px] sm:h-[560px]"
      >
        {orbitCards.map((card, i) => (
          <figure
            key={card.label}
            ref={(el) => {
              cardRefs.current[i] = el;
            }}
            className="absolute left-1/2 top-1/2 m-0 aspect-[16/9] w-[min(460px,86%)] cursor-pointer overflow-hidden rounded-[38px] border border-cyan-300/50 bg-white/10 backdrop-blur-[14px] will-change-transform"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={card.src}
              alt={card.alt}
              loading={i === 0 ? "eager" : "lazy"}
              decoding="async"
              className="block h-full w-full object-cover"
            />
            <figcaption className="absolute inset-x-4 bottom-3.5 z-[2] text-[15px] text-white [text-shadow:0_2px_12px_#000]">
              <b className="text-cyan-300">{card.label}</b> · {card.sub}
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="mt-3.5 flex justify-center gap-[7px]" aria-hidden>
        {orbitCards.map((card, i) => (
          <i
            key={card.label}
            className={`block h-2 rounded-full transition-all duration-300 ${i === main ? "w-6 bg-cyan-400" : "w-2 bg-[#44539b]"}`}
          />
        ))}
      </div>
    </div>
  );
}

export function HomeOrbitSummary() {
  return (
    <div className="bg-[#060b1f] text-[#eef2ff]">
      {/* Hero: all-services intro + glass orbit */}
      <section className="overflow-hidden border-b border-[#2b3870] bg-[radial-gradient(760px_380px_at_88%_0,rgba(124,58,237,.3),transparent_65%),radial-gradient(640px_340px_at_4%_18%,rgba(8,145,178,.24),transparent_65%)] py-14">
        <div className="mx-auto grid max-w-[1180px] items-center gap-10 px-6 lg:grid-cols-[1.05fr_.95fr] lg:gap-12">
          <div>
            <p className="text-xs font-extrabold tracking-[.16em] text-cyan-300">SOCIAL MEDIA GROWTH STUDIO</p>
            <h2 className="mt-4 font-display text-[clamp(2.4rem,5vw,4.1rem)] font-medium leading-[1.04]">
              Your work deserves{" "}
              <span className="bg-gradient-to-r from-violet-300 to-cyan-300 bg-clip-text italic text-transparent">to be seen.</span>
            </h2>
            <p className="mt-5 max-w-[560px] text-lg leading-relaxed text-[#aebadd]">
              YouTube, Facebook, Instagram, ads, design and LinkedIn — packaged clearly so the right people can find you,
              understand you and trust you.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="/contact" className="rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 px-6 py-3.5 font-bold text-white shadow-[0_10px_30px_rgba(124,58,237,.27)] transition hover:-translate-y-0.5">
                Request Free Audit
              </a>
              <a href="/portfolio" className="rounded-full border border-[#44539b] px-6 py-3.5 font-bold text-[#dbe4ff] transition hover:-translate-y-0.5">
                See Before / After
              </a>
            </div>
            <div className="mt-6 flex flex-wrap gap-2.5 text-sm text-[#c7d2fe]">
              {["20 sample boards", "6 service lines", "Free first step", "Approval-first"].map((x) => (
                <span key={x} className="rounded-full border border-[#2b3870] bg-[#0b1433]/70 px-3 py-1.5">{x}</span>
              ))}
            </div>
            <p className="mt-5 text-[13px] text-[#8fa0cf]">
              Illustrative samples; no views, ranking, sales or income guarantee.
            </p>
          </div>
          <GlassOrbit />
        </div>
      </section>

      {/* Start here */}
      <section className="py-14">
        <div className="mx-auto max-w-[1180px] px-6">
          <p className="text-xs font-extrabold tracking-[.16em] text-cyan-300">START HERE</p>
          <h2 className="mt-2.5 font-display text-[clamp(2rem,4vw,2.75rem)] leading-tight">Proof first. Then decide.</h2>
          <p className="mt-2.5 max-w-[700px] text-[#aebadd]">
            No pressure and no promise you cannot check. You see the work on your own channel or Page before a bigger step.
          </p>
          <div className="mt-7 rounded-[20px] border border-cyan-300/60 bg-gradient-to-br from-[#101b45] to-[#0a1230] p-6">
            <p className="text-xs font-extrabold uppercase tracking-[.14em] text-cyan-300">Step 1 · Free</p>
            <h3 className="mt-2 text-xl font-semibold">Free Audit — US$0</h3>
            <p className="mt-2 leading-relaxed text-[#aebadd]">Marked audit note and 3 titles reworked. Judge the work first, then choose a service below.</p>
            <a href={orderHref("Not sure — free audit first", "Free Audit — US$0")} className={orderBtn}>Order Free Audit →</a>
          </div>
        </div>
      </section>


      {/* Category summary — details live on their own pages */}
      <section className="border-t border-[#2b3870] py-14">
        <div className="mx-auto max-w-[1180px] px-6">
          <p className="text-xs font-extrabold tracking-[.16em] text-cyan-300">EXPLORE THE STUDIO</p>
          <h2 className="mt-2.5 font-display text-[clamp(2rem,4vw,2.75rem)] leading-tight">Everything in its place</h2>
          <div className="mt-7 grid gap-[18px] sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["Services","YouTube, Facebook, Instagram, ads, design, video and Executive LinkedIn.","/services"],
              ["Portfolio","Before / after work samples, topic by topic.","/portfolio"],
              ["Insights","Practical articles for creators, founders and busy leaders.","/blog"],
              ["Pricing","Small first step, clear price for every service.","/pricing"],
              ["About","Who we help, how we work, and what we will not do.","/about"],
              ["Contact","Send your channel, Page or profile link for a free audit.","/contact"],
            ].map(([t,d,h])=>(
              <a key={t} href={h} className="rounded-[20px] border border-[#2b3870] bg-gradient-to-br from-[#101b45] to-[#0a1230] p-6 transition hover:-translate-y-1 hover:border-cyan-300">
                <h3 className="text-xl font-semibold">{t}</h3>
                <p className="mt-2 text-[#aebadd]">{d}</p>
                <p className="mt-4 font-bold text-cyan-300">Open {t} →</p>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export function SocialServicesSection() {
  return (
    <div className="bg-[#060b1f] text-[#eef2ff]">
      {/* Services */}
      <section id="all-services" className="py-14">
        <div className="mx-auto max-w-[1180px] px-6">
          <p className="text-xs font-extrabold tracking-[.16em] text-cyan-300">SERVICES</p>
          <h2 className="mt-2.5 font-display text-[clamp(2rem,4vw,2.75rem)] leading-tight">One studio. Every platform.</h2>
          <p className="mt-2.5 max-w-[700px] text-[#aebadd]">
            Start where the problem is. Each service stands alone — you do not need to buy everything.
          </p>
          <div className="mt-7 grid gap-[18px] md:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <article
                key={s.tag}
                className={`rounded-[20px] border p-6 transition hover:-translate-y-1.5 hover:border-cyan-300 ${
                  s.featured
                    ? "border-[#5b5fc7] bg-gradient-to-br from-[#1b1450] to-[#0a2a44] lg:col-span-2"
                    : "border-[#2b3870] bg-gradient-to-br from-[#101b45] to-[#0a1230]"
                }`}
              >
                <p className="text-xs font-extrabold uppercase tracking-[.14em] text-cyan-300">{s.tag}</p>
                <h3 className="mt-2 text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-[17px] text-[#e6ebff]">{s.outcome}</p>
                <ul className="mt-3.5 list-disc space-y-1 pl-[18px] leading-relaxed text-[#aebadd]">
                  {s.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <figure className="my-3.5 overflow-hidden rounded-[14px] border border-[#2b3870]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.sample} alt={`${s.tag} work sample`} loading="lazy" decoding="async" className="block aspect-[16/8] w-full object-cover" />
                  <figcaption className="bg-[#08102b] px-3 py-2.5 text-[13px] text-[#aebadd]">{s.sampleText}</figcaption>
                </figure>
                <p className="border-t border-[#2b3870] pt-3.5 text-[#8fa0cf]">{s.price}</p>
                <a href={orderHref(s.order, s.price)} className={orderBtn} aria-label={`Order ${s.order}`}>Order {s.order} →</a>
              </article>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}

export function SocialSamplesSection() {
  const [filter, setFilter] = useState<string>("all");
  const [showAll, setShowAll] = useState(false);
  const ytCards =
    filter === "all" || filter === "youtube"
      ? ytSamples.filter(([f]) => showAll || filter !== "all" || featuredSamples.has(f))
      : [];
  const extraCards = extraSamples.filter(([c]) => filter === "all" || c === filter);
  return (
    <div className="bg-[#060b1f] text-[#eef2ff]">
      {/* Samples */}
      <section id="social-samples" className="py-14">
        <div className="mx-auto max-w-[1180px] px-6">
          <p className="text-xs font-extrabold tracking-[.16em] text-cyan-300">SAMPLES</p>
          <h2 className="mt-2.5 font-display text-[clamp(2rem,4vw,2.75rem)] leading-tight">Before / after, topic by topic</h2>
          <p className="mt-2.5 max-w-[700px] text-[#aebadd]">
            Six featured boards first. Open the full set when you want more — every topic has its own design.
          </p>
          <div className="mb-[18px] mt-6 flex flex-wrap gap-2">
            {cats.map(([f, n]) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`rounded-full px-4 py-2.5 ${
                  filter === f
                    ? "bg-gradient-to-r from-violet-600 to-cyan-500 font-bold text-white"
                    : "border border-[#2b3870] bg-[#0b1433] text-[#c7d2fe]"
                }`}
              >
                {n}
              </button>
            ))}
          </div>
          <div className="grid gap-[18px] sm:grid-cols-2 lg:grid-cols-3">
            {ytCards.map(([f, n]) => (
              <article key={f} className="overflow-hidden rounded-[18px] border border-[#2b3870] bg-[#0b1433]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/all-services/thumbs/${f}-sample-v3.svg`}
                  alt={`${n} sample`}
                  loading="lazy"
                  decoding="async"
                  className="block aspect-video w-full object-cover transition duration-500 hover:scale-105"
                />
                <div className="p-4">
                  <span className="text-[11px] font-extrabold uppercase tracking-[.13em] text-cyan-300">YouTube</span>
                  <h3 className="my-1.5 font-semibold">{n} Channel</h3>
                  <p className="text-sm text-[#aebadd]">Title · Description · Tags · Thumbnail · Banner · Logo</p>
                </div>
              </article>
            ))}
            {extraCards.map(([c, label, t, p, bg]) => (
              <article key={c} className="overflow-hidden rounded-[18px] border border-[#2b3870] bg-[#0b1433]">
                <div
                  className="grid aspect-video place-items-center p-[22px] text-center font-display text-2xl"
                  style={{ background: bg }}
                >
                  {t}
                </div>
                <div className="p-4">
                  <span className="text-[11px] font-extrabold uppercase tracking-[.13em] text-cyan-300">{label}</span>
                  <h3 className="my-1.5 font-semibold">{t}</h3>
                  <p className="text-sm text-[#aebadd]">{p}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-[22px] text-center">
            <button
              onClick={() => setShowAll((v) => !v)}
              className="rounded-full border border-[#44539b] px-6 py-3 font-bold text-[#dbe4ff]"
            >
              {showAll ? "Show featured samples only" : "Show all 20 YouTube samples"}
            </button>
          </div>
          <p className="mt-4 text-[13px] text-[#8fa0cf]">
            Illustrative sample boards, not client results. Real client work is shown only with permission.
          </p>
        </div>
      </section>

    </div>
  );
}

export function SocialPricingSection() {
  return (
    <div className="bg-[#060b1f] text-[#eef2ff]">
      {/* Pricing */}
      <section id="social-pricing" className="py-14">
        <div className="mx-auto max-w-[1180px] px-6">
          <p className="text-xs font-extrabold tracking-[.16em] text-cyan-300">PRICING</p>
          <h2 className="mt-2.5 font-display text-[clamp(2rem,4vw,2.75rem)] leading-tight">Small first step, clear price</h2>
          <p className="mt-2.5 max-w-[700px] text-[#aebadd]">
            Final price is by scope — neither cheapened nor inflated. No guarantee of views, ranking, sales or income.
          </p>
          <div className="mt-7 grid gap-[18px] md:grid-cols-3">
            {[
              ["Step 1", "Free Audit", "US$0", ["Marked audit note", "3 titles reworked", "Judge the work first"], false, "Not sure — free audit first"],
              ["Most direct start", "10-Video SEO Pack", "US$49", ["Title, description, tags", "Thumbnail direction", "Channel keyword check"], true, "YouTube Growth"],
              ["Monthly", "Growth Support", "US$149/mo", ["Packaging for new uploads", "Design and content support", "Monthly review"], false, "YouTube Growth"],
            ].map(([tag, title, amt, items, pop, service]) => (
              <div
                key={title as string}
                className={`flex flex-col rounded-[20px] border bg-gradient-to-br from-[#101b45] to-[#0a1230] p-6 ${
                  pop ? "border-cyan-300 md:-translate-y-1.5" : "border-[#2b3870]"
                }`}
              >
                <p className="text-xs font-extrabold uppercase tracking-[.14em] text-cyan-300">{tag as string}</p>
                <h3 className="mt-2 text-xl font-semibold">{title as string}</h3>
                <p className="my-2.5 text-[38px] font-extrabold leading-none">{amt as string}</p>
                <ul className="list-disc space-y-1 pl-[18px] leading-relaxed text-[#aebadd]">
                  {(items as string[]).map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
                <div className="mt-auto"><a href={orderHref(service as string, `${title as string} — ${amt as string}`)} className={orderBtn} aria-label={`Order ${title as string}`}>Order {title as string} →</a></div>
              </div>
            ))}
          </div>
          <div className="mt-8 grid gap-[18px] sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["YouTube Growth", "10-Video SEO Pack", "US$49", "Title, description, tags, thumbnail direction. Monthly Growth Support US$149/mo."],
              ["Facebook & Instagram", "Page Setup", "from US$49", "Page / profile setup and SEO. Content support from US$99/mo."],
              ["Ads Campaigns", "Campaign Setup", "from US$75", "Facebook, Instagram and Google setup. Management from US$99/mo + your ad spend."],
              ["Design", "Identity Kit", "from US$29", "Icon logo, banner and About. Thumbnail packs priced by scope."],
              ["Video Editing", "Shorts / Reels Pack", "from US$49", "Hook-first editing with word-by-word captions."],
              ["Executive LinkedIn", "Profile Starter", "US$99", "Bangladesh: BDT 7,500. Brand Sprint US$199 / BDT 12,000. Monthly Content Support custom by scope."],
            ].map(([service, name, amt, note]) => (
              <article key={service} className="flex flex-col rounded-[20px] border border-[#2b3870] bg-gradient-to-br from-[#101b45] to-[#0a1230] p-6 transition hover:-translate-y-1 hover:border-cyan-300">
                <p className="text-xs font-extrabold uppercase tracking-[.14em] text-cyan-300">{service}</p>
                <h3 className="mt-2 text-xl font-semibold">{name}</h3>
                <p className="my-2.5 text-[34px] font-extrabold leading-none">{amt}</p>
                <p className="leading-relaxed text-[#aebadd]">{note}</p>
                <div className="mt-auto"><a href={orderHref(service, `${name} — ${amt}`)} className={orderBtn} aria-label={`Order ${service}`}>Order {service} →</a></div>
              </article>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}

export function SocialContactSection() {
  return (
    <div className="bg-[#060b1f] text-[#eef2ff]">
      {/* Contact / free audit */}
      <section id="free-audit" className="py-14">
        <div className="mx-auto max-w-[1180px] px-6">
          <div className="rounded-[26px] border border-[#2b3870] bg-[radial-gradient(700px_300px_at_50%_0,rgba(124,58,237,.27),transparent)] px-6 py-12">
            <div className="text-center">
              <p className="text-xs font-extrabold tracking-[.16em] text-cyan-300">FREE FIRST STEP</p>
              <h2 className="mt-2.5 font-display text-[clamp(2rem,4vw,2.75rem)] leading-tight">Send your link. See the proof.</h2>
              <p className="mx-auto mt-2.5 max-w-[700px] text-[#aebadd]">
                Write your channel or Page link and what you need. Your message opens in your email app, addressed to us —
                nothing is sent until you press send.
              </p>
            </div>
            <div className="mt-[26px] grid gap-[26px] text-left md:grid-cols-[.9fr_1.1fr]">
              <div>
                <h3 className="text-xl font-semibold">Reach us directly</h3>
                <p className="mt-3 text-[#aebadd]">
                  Email
                  <br />
                  <a href="mailto:salehinss71@gmail.com" className="font-bold text-white">
                    salehinss71@gmail.com
                  </a>
                </p>
                <p className="mt-4 text-[#aebadd]">
                  Salehin Master
                  <br />
                  Social Media &amp; YouTube Growth Support
                </p>
                <p className="mt-4 text-[13px] text-[#8fa0cf]">
                  Free first step: marked audit + 3 titles reworked. No password ever needed.
                </p>
              </div>
              <form
                className="grid gap-3"
                onSubmit={(e) => {
                  e.preventDefault();
                  const f = new FormData(e.currentTarget);
                  const body = `Name: ${f.get("name")}\nEmail: ${f.get("email")}\nChannel/Page link: ${f.get("link")}\nService: ${f.get("service")}\n\n${f.get("message")}`;
                  window.location.href =
                    "mailto:salehinss71@gmail.com?subject=" +
                    encodeURIComponent(`Free Audit Request — ${f.get("service")}`) +
                    "&body=" +
                    encodeURIComponent(body);
                }}
              >
                {(
                  [
                    ["Your name", "name", "text", "Your name", true],
                    ["Your email", "email", "email", "you@example.com", true],
                    ["Channel / Page / Profile link", "link", "url", "https://youtube.com/@yourchannel", false],
                  ] as const
                ).map(([label, name, type, placeholder, required]) => (
                  <label key={name} className="text-[13px] font-bold text-[#c7d2fe]">
                    {label}
                    <input
                      name={name}
                      type={type}
                      required={required}
                      placeholder={placeholder}
                      className="mt-1.5 w-full rounded-xl border border-[#44539b] bg-[#08102b] px-3.5 py-3 font-normal text-white outline-none focus:border-cyan-300"
                    />
                  </label>
                ))}
                <label className="text-[13px] font-bold text-[#c7d2fe]">
                  Service you need
                  <select
                    name="service"
                    className="mt-1.5 w-full rounded-xl border border-[#44539b] bg-[#08102b] px-3.5 py-3 font-normal text-white outline-none focus:border-cyan-300"
                  >
                    <option>YouTube Growth</option>
                    <option>Facebook &amp; Instagram</option>
                    <option>Ads Campaigns</option>
                    <option>Design</option>
                    <option>Video Editing</option>
                    <option>Executive LinkedIn</option>
                    <option>Not sure — free audit first</option>
                  </select>
                </label>
                <label className="text-[13px] font-bold text-[#c7d2fe]">
                  Your message
                  <textarea
                    name="message"
                    rows={4}
                    placeholder="Tell us your views, subscribers, or what is not working..."
                    className="mt-1.5 w-full rounded-xl border border-[#44539b] bg-[#08102b] px-3.5 py-3 font-normal text-white outline-none focus:border-cyan-300"
                  />
                </label>
                <button
                  type="submit"
                  className="rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 px-6 py-3.5 font-bold text-white shadow-[0_10px_30px_rgba(124,58,237,.27)] transition hover:-translate-y-0.5"
                >
                  Send Message by Email
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
