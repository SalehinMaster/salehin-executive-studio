"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CalendarDays, Check, ChevronLeft, ChevronRight, CircleUserRound, ClipboardCheck, Map, MessageSquareCheck, Palette, PenLine, Pause, Play } from "lucide-react";

const samples = [
  { icon: CircleUserRound, label: "Sample 01 · Profile demo", title: "Your ID, arranged to earn trust", image: "/sample-profile-before-after.svg", alt: "Sample LinkedIn-style profile before and after with cover, photo, headline, location, bio, contact info, Connect and Message buttons", article: "A visitor should understand who you help within seconds. We arrange the cover, photo, headline, location, bio, contact route and message buttons so your experience reads as a clear promise — not only a job title.", receive: "Cover + headline + bio + contact route" },
  { icon: PenLine, label: "Sample 02 · Post demo", title: "Posts written in your voice", image: "/sample-executive-post.svg", alt: "Sample executive post and article with profile header, written article, designed visual, approval buttons and social actions", article: "You send a short voice note or rough idea. We turn it into a readable executive post with a designed visual, then send the exact draft back for approval before anything is published.", receive: "Approval-ready post + visual" },
  { icon: CalendarDays, label: "Sample 03 · Management demo", title: "Calendar and approval, managed", image: "/sample-calendar-approval.svg", alt: "Sample content calendar dashboard showing weekly topics, times, draft, waiting, approved and scheduled statuses", article: "Every week is planned in one place: topic, draft, visual, status and schedule. You can see what is approved, what is waiting for you, and what is ready — without chasing messages or files.", receive: "7-day plan + approval dashboard" },
  { icon: MessageSquareCheck, label: "Sample 04 · Approval demo", title: "Nothing publishes without you", image: "/sample-approval-workflow.svg", alt: "Sample approval chat with voice note, draft ready message, Approve and Edit buttons, and five-step workflow", article: "Send a voice note, review the exact post and visual, then approve, request an edit or pause. You keep control without giving anyone your password.", receive: "Exact draft + approve / edit control" },
  { icon: ClipboardCheck, label: "Sample 05 · Audit demo", title: "See exactly what to fix first", image: "/sample-profile-audit.svg", alt: "Sample profile audit report checking cover, headline, location, contact, bio, featured section and recent posts with priority action plan", article: "We check what a visitor actually sees — cover, headline, location, contact, bio, featured work and recent posts — then give you a clear priority order, not vague advice.", receive: "Audit report + priority action plan" },
  { icon: Palette, label: "Sample 06 · Brand kit demo", title: "One recognisable executive look", image: "/sample-brand-visual-kit.svg", alt: "Sample brand visual kit with logo, profile cover, colour palette, typography, post template, article cover and profile banner", article: "Your logo, cover, colours, type and post templates work as one system, so every profile visit and every post feels like the same credible person.", receive: "Logo + cover + templates + palette" },
  { icon: Map, label: "Sample 07 · Work map", title: "How we work with you", image: "/sample-work-map.svg", alt: "Sample work map showing Audit, Position, Create, Approve and Publish with deliverables and approval gate", article: "First we audit your profile and goals. Then we position your story, create posts and visuals, and bring every draft to you for approval. Only after your approval do we schedule and publish.", receive: "Nothing publishes without your approval" },
] as const;

const AUTOPLAY_MS = 4800;

export function SampleWorkCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [playing, setPlaying] = useState(true);
  const touchX = useRef<number | null>(null);

  const go = useCallback((index: number) => {
    setActive(((index % samples.length) + samples.length) % samples.length);
  }, []);
  const next = useCallback(() => go(active + 1), [active, go]);
  const prev = useCallback(() => go(active - 1), [active, go]);

  useEffect(() => {
    if (!playing || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (!document.hidden) setActive((value) => (value + 1) % samples.length);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [playing, paused, active]);

  const current = samples[active];
  const CurrentIcon = current.icon;

  return (
    <div
      className="relative mx-auto mt-10 max-w-6xl [--slide-w:92%] sm:[--slide-w:84%] lg:[--slide-w:78%]"
      role="region"
      aria-roledescription="carousel"
      aria-label="Sample work"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") next();
        if (event.key === "ArrowLeft") prev();
      }}
    >
      <div
        className="overflow-hidden py-2 [mask-image:linear-gradient(90deg,transparent,black_6%,black_94%,transparent)]"
        onTouchStart={(event) => {
          touchX.current = event.touches[0].clientX;
          setPaused(true);
        }}
        onTouchEnd={(event) => {
          if (touchX.current !== null) {
            const delta = event.changedTouches[0].clientX - touchX.current;
            if (Math.abs(delta) > 42) (delta < 0 ? next : prev)();
          }
          touchX.current = null;
          setPaused(false);
        }}
      >
        <div
          className="flex transition-transform duration-[950ms] ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none"
          style={{
            transform: `translateX(calc((100% - var(--slide-w)) / 2 - ${active} * var(--slide-w)))`,
          }}
        >
          {samples.map(({ label, image, alt, ...rest }, index) => (
            <div
              key={label}
              className="shrink-0 px-2 sm:px-3"
              style={{ width: "var(--slide-w)" }}
              aria-hidden={index !== active}
            >
              <button
                type="button"
                tabIndex={index === active ? -1 : 0}
                onClick={() => go(index)}
                aria-label={`Show ${label}`}
                className={`demo-service-card group relative block w-full overflow-hidden rounded-[1.75rem] text-left transition duration-700 motion-reduce:transition-none ${
                  index === active
                    ? "scale-100 opacity-100"
                    : "scale-[0.94] opacity-45 saturate-75 hover:opacity-75"
                }`}
              >
                  {Math.min(Math.abs(index-active),samples.length-Math.abs(index-active))<=1 ? <img src={image} alt={index === active ? alt : ""} loading="lazy" decoding="async" draggable={false} className="aspect-[4/3] w-full select-none bg-background object-contain" /> : <span aria-hidden className="block aspect-[4/3] w-full bg-background" />}
              </button>
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={prev}
        aria-label="Previous sample"
        className="absolute left-0 top-[34%] z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-secondary/40 bg-background/85 text-foreground shadow-[0_0_28px_rgba(6,182,212,.25)] backdrop-blur transition hover:scale-105 hover:border-secondary sm:left-2 sm:size-12"
      >
        <ChevronLeft className="size-6" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={next}
        aria-label="Next sample"
        className="absolute right-0 top-[34%] z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-secondary/40 bg-background/85 text-foreground shadow-[0_0_28px_rgba(6,182,212,.25)] backdrop-blur transition hover:scale-105 hover:border-secondary sm:right-2 sm:size-12"
      >
        <ChevronRight className="size-6" aria-hidden="true" />
      </button>

      <article
        key={active}
        className="sample-caption-in mx-auto mt-6 min-h-44 max-w-3xl text-center sm:min-h-40"
      >
        <span className="demo-icon-tile mx-auto flex size-11 items-center justify-center rounded-2xl">
          <CurrentIcon className="size-5 text-white" aria-hidden="true" />
        </span>
        <h3 className="mt-4 font-display text-3xl font-medium leading-tight text-foreground sm:text-4xl">
          {current.title}
        </h3>
        <p className="mx-auto mt-3 max-w-2xl leading-7 text-muted">{current.article}</p>
        <p className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-secondary">
          <Check className="size-4" aria-hidden="true" /> You receive · {current.receive}
        </p>
      </article>

      <div className="mt-5 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => setPlaying((value) => !value)}
          aria-label={playing ? "Pause sample slideshow" : "Play sample slideshow"}
          className="flex size-9 items-center justify-center rounded-full border border-border bg-surface/80 text-muted transition hover:border-secondary hover:text-foreground"
        >
          {playing ? <Pause className="size-4" aria-hidden="true" /> : <Play className="size-4" aria-hidden="true" />}
        </button>
        <div className="flex items-center gap-2" role="tablist" aria-label="Choose sample">
          {samples.map(({ label }, index) => (
            <button
              key={label}
              type="button"
              role="tab"
              aria-selected={index === active}
              aria-label={`Go to ${label}`}
              onClick={() => go(index)}
              className={`h-2.5 rounded-full transition-all duration-500 ${
                index === active
                  ? "w-10 bg-gradient-to-r from-primary to-secondary"
                  : "w-2.5 bg-muted/40 hover:bg-secondary/70"
              }`}
            />
          ))}
        </div>
        <span className="text-xs font-semibold tabular-nums tracking-[0.18em] text-subtle">
          {String(active + 1).padStart(2, "0")} / {String(samples.length).padStart(2, "0")}
        </span>
      </div>

      <div className="mx-auto mt-4 h-0.5 max-w-3xl overflow-hidden rounded-full bg-border/60" aria-hidden="true">
        {playing && !paused && (
          <div
            key={active}
            className="sample-progress h-full rounded-full bg-gradient-to-r from-primary to-secondary"
            style={{ animationDuration: `${AUTOPLAY_MS}ms` }}
          />
        )}
      </div>
    </div>
  );
}
