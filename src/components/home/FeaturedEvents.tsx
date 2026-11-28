import Link from "next/link";
import { ArrowRight, Clock, MapPin } from "lucide-react";
import { EventPoster } from "@/components/events/EventPoster";
import { GridCrosshairs } from "@/components/ui/GridCrosshairs";
import { KineticText } from "@/components/ui/KineticText";
import { ScrollStage } from "@/components/ui/ScrollStage";
import { getUpcomingEvents } from "@/data/events";

export function FeaturedEvents() {
  // Exclude the very next upcoming session (already featured with live countdown in HeroSection)
  const remainingUpcoming = getUpcomingEvents().slice(1, 3);

  if (remainingUpcoming.length === 0) return null;

  return (
    <section
      aria-labelledby="featured-events-heading"
      className="relative bg-canvas py-10 lg:py-16"
    >
      <ScrollStage className="w-full">
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-10">
          {/* Swiss Editorial Section Header */}
          <div className="flex flex-col gap-4 border-b border-hairline pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-2 inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-[1.5px] bg-[#34A853]"
                />
                <span>Campus Calendar</span>
              </p>
              <h2
                id="featured-events-heading"
                className="text-3xl font-extrabold tracking-[-0.032em] text-ink text-balance sm:text-4xl lg:text-[2.65rem] lg:leading-[1.04]"
              >
                <KineticText text="Upcoming on campus" />
              </h2>
              <p className="mt-2 max-w-[52ch] text-base text-ink-muted text-pretty">
                In-person code labs and hybrid workshops across RVCE seminar
                halls.
              </p>
            </div>

            <Link
              href="/events"
              className="group inline-flex min-h-[42px] shrink-0 items-center gap-1.5 self-start whitespace-nowrap font-mono text-xs font-semibold text-gdg-blue-ink transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4285F4] sm:self-auto"
            >
              <span>Open full calendar</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* Vibrant 2-Column Side-by-Side M3 Event Poster Grid (Zero Duplicate Hero Session) */}
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {remainingUpcoming.map((event) => (
              <article
                key={event.slug}
                className="gdg-card-bevel group relative flex h-full flex-col overflow-hidden rounded-xl border border-hairline bg-surface transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 hover:border-ink/30 hover:shadow-[0_24px_48px_-16px_rgba(0,0,0,0.28)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <div className="overflow-hidden border-b border-hairline">
                  <EventPoster
                    event={event}
                    size="hero"
                    className="h-[192px] min-h-0 sm:h-[224px]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <h3 className="font-display text-xl font-extrabold tracking-tight text-ink sm:text-2xl">
                      <Link
                        href={`/events/${event.slug}`}
                        className="rounded transition-colors group-hover:text-gdg-blue-ink after:absolute after:inset-0 after:content-[''] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4285F4]"
                      >
                        {event.title}
                      </Link>
                    </h3>

                    <p className="mt-2 line-clamp-1 text-sm leading-relaxed text-ink-muted sm:text-[15px]">
                      {event.tagline}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-col gap-3 border-t border-hairline pt-4 sm:flex-row sm:items-center sm:justify-between">
                    <dl className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-xs text-ink-muted">
                      <div className="flex items-center gap-1.5">
                        <dt className="sr-only">Time</dt>
                        <Clock
                          className="h-3.5 w-3.5 text-gdg-green"
                          aria-hidden="true"
                        />
                        <dd className="tabular-nums">{event.timeDisplay}</dd>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <dt className="sr-only">Venue</dt>
                        <MapPin
                          className="h-3.5 w-3.5 text-gdg-red"
                          aria-hidden="true"
                        />
                        <dd>
                          {event.venue} &middot; {event.mode}
                        </dd>
                      </div>
                    </dl>

                    <span
                      aria-hidden="true"
                      className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap font-mono text-xs font-semibold text-ink transition-colors group-hover:text-gdg-blue-ink"
                    >
                      <span>Details &amp; .ics</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Compact Full-Width Footer Strip */}
          <div className="mt-6 flex flex-col gap-3 rounded-xl border border-hairline bg-surface-muted/40 px-5 py-3.5 font-mono text-xs sm:flex-row sm:items-center sm:justify-between">
            <p className="text-ink-muted">
              Open to all RVCE branches &middot; Every session exports to{" "}
              <span className="font-semibold text-ink">.ics</span>
            </p>
            <Link
              href="/events"
              className="group inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap font-semibold text-gdg-blue-ink transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4285F4]"
            >
              <span>Browse all 6 sessions</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </ScrollStage>
      <GridCrosshairs />
    </section>
  );
}
