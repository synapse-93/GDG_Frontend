import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { RecapParallaxGrid } from "@/components/home/RecapParallaxGrid";
import { GridCrosshairs } from "@/components/ui/GridCrosshairs";
import { KineticText } from "@/components/ui/KineticText";
import { ScrollStage } from "@/components/ui/ScrollStage";
import { getPastEvents, type EventTrack } from "@/data/events";
import { siteConfig } from "@/data/site";

const TRACK_SQUARE: Record<EventTrack, string> = {
  Web: "bg-[#4285F4]",
  "AI / ML": "bg-[#34A853]",
  Cloud: "bg-[#EA4335]",
  Android: "bg-[#FBBC04]",
};

export function LatestRecap() {
  const { latestRecap } = siteConfig;
  const pastEvents = getPastEvents().filter((ev) => Boolean(ev.recapImage));

  return (
    <section
      aria-labelledby="latest-recap-heading"
      className="relative border-b border-hairline bg-surface-muted/45 py-10 lg:py-16"
    >
      <ScrollStage className="w-full">
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-10">
          {/* Editorial Section Header */}
          <div className="flex flex-col gap-4 border-b border-hairline pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-2 inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-[1.5px] bg-[#EA4335]"
                />
                <span>Latest Recaps</span>
              </p>
              <h2
                id="latest-recap-heading"
                className="text-3xl font-extrabold text-ink sm:text-4xl lg:text-[2.65rem]"
              >
                <KineticText text="From recent campus sessions" />
              </h2>
              <p className="mt-2 max-w-[58ch] text-base leading-relaxed text-ink-muted text-pretty">
                {latestRecap.summary}
              </p>
            </div>

            <Link
              href="/events?status=past"
              className="group inline-flex min-h-[42px] shrink-0 items-center gap-1.5 self-start whitespace-nowrap font-mono text-xs font-semibold text-gdg-blue-ink transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4285F4] sm:self-auto"
            >
              <span>All past recaps</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* Scroll-Scrubbed 3-Column Past Event Photography Grid */}
          <RecapParallaxGrid className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {pastEvents.map((ev) => {
              const photo = ev.recapImage!;
              return (
                <Link
                  key={ev.slug}
                  href={`/events/${ev.slug}`}
                  className="gdg-card-bevel group flex flex-col overflow-hidden rounded-xl border border-hairline bg-surface transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 hover:border-ink/30 hover:shadow-[0_24px_48px_-16px_rgba(0,0,0,0.32)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4285F4]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-hairline bg-surface-muted">
                    <div className="scroll-parallax-img relative h-full w-full">
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.08] motion-reduce:transform-none motion-reduce:transition-none"
                      />
                    </div>
                    <span className="pointer-events-none absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-black/55 px-2 py-0.5 font-mono text-[10.5px] font-semibold text-white backdrop-blur-[2px]">
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 rounded-[1.5px] ${TRACK_SQUARE[ev.track]}`}
                      />
                      <span>{ev.track}</span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-3 right-3 z-10 inline-flex translate-y-2 items-center gap-1 rounded-md border border-white/25 bg-black/65 px-2.5 py-1 font-mono text-[11px] font-semibold text-white opacity-0 backdrop-blur-[3px] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100 motion-reduce:translate-y-0 motion-reduce:transition-none"
                    >
                      <span>Read Recap</span>
                      <ArrowRight className="h-3 w-3" />
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between gap-2 p-4">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-base font-bold leading-snug tracking-tight text-ink transition-colors group-hover:text-gdg-blue-ink">
                        {ev.title}
                      </h3>
                      <ArrowRight
                        className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:text-gdg-blue-ink"
                        aria-hidden="true"
                      />
                    </div>

                    <div className="flex items-center justify-between gap-2 font-mono text-xs text-ink-muted tabular-nums">
                      <span>
                        {ev.dateDisplay} &middot; {ev.venue}
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </RecapParallaxGrid>
        </div>
      </ScrollStage>
      <GridCrosshairs />
    </section>
  );
}
