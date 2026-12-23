import Link from "next/link";
// Embed-ready: add approved YouTube IDs here after Salehin approval; empty ID shows poster only.
const videos = [
  { title: "Profile before / after", poster: "/sample-profile-before-after.svg", youtubeId: "" },
  { title: "Executive post demo", poster: "/sample-executive-post.svg", youtubeId: "" },
  { title: "Calendar + approval", poster: "/sample-calendar-approval.svg", youtubeId: "" },
  { title: "Approval workflow", poster: "/sample-approval-workflow.svg", youtubeId: "" },
  { title: "Our work map", poster: "/sample-work-map.svg", youtubeId: "" },
];
export function SampleVideos() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <p className="text-sm font-semibold uppercase tracking-widest text-secondary">Sample videos</p>
      <h2 className="mt-3 font-display text-3xl text-foreground">See the work before you buy</h2>
      <p className="mt-3 text-muted">Illustrative demos — not client work or results. Videos publish here after hosting approval; posters show the exact demo scenes.</p>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {videos.map((v) => (
          <figure key={v.title} className="demo-service-card overflow-hidden rounded-3xl">
            {v.youtubeId ? (
              <iframe className="aspect-video w-full" src={`https://www.youtube-nocookie.com/embed/${v.youtubeId}`} title={v.title} loading="lazy" allowFullScreen />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={v.poster} alt={`${v.title} sample demo`} loading="lazy" className="aspect-[4/3] w-full object-contain" />
            )}
            <figcaption className="p-4 text-sm text-muted">{v.title} · Sample demo</figcaption>
          </figure>
        ))}
      </div>
      <p className="mt-6 text-sm text-muted">Read: <Link className="text-secondary underline" href="/blog/how-much-does-linkedin-ghostwriting-cost">ghostwriting cost guide</Link> · <Link className="text-secondary underline" href="/portfolio">sample work</Link></p>
    </section>
  );
}
