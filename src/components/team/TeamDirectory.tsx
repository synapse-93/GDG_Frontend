"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, RotateCcw, SearchX } from "lucide-react";
import { TeamCard } from "@/components/team/TeamCard";
import {
  TeamFilters,
  type VerticalFilter,
} from "@/components/team/TeamFilters";
import { KineticText } from "@/components/ui/KineticText";
import { ScrollStage } from "@/components/ui/ScrollStage";
import {
  TEAM_VERTICALS,
  type TeamMember,
  type TeamVertical,
} from "@/data/team";

interface TeamDirectoryProps {
  members: TeamMember[];
}

function parseVerticalParam(value: string | null): VerticalFilter {
  if (value && (TEAM_VERTICALS as readonly string[]).includes(value)) {
    return value as TeamVertical;
  }
  return "All";
}

function matchesTeamSearch(member: TeamMember, normalized: string): boolean {
  if (!normalized) return true;
  const searchable = [
    member.name,
    member.role,
    member.vertical,
    member.askMeAbout,
    member.bio,
    ...member.techStack,
  ]
    .join(" ")
    .toLowerCase();

  return searchable.includes(normalized);
}

const FOUR_COL_TILTS = [-2, 1.5, -1.5, 2] as const;
const TWO_COL_TILTS = [-1.8, 1.8] as const;

/** Computes vertical sag (px) along the quadratic Bézier wire M 0 6 Q 500 28 1000 6 */
function getWireDropPx(colIdx: number, colCount: number): number {
  const t = (colIdx + 0.5) / colCount;
  const y = (1 - t) * (1 - t) * 6 + 2 * (1 - t) * t * 28 + t * t * 6;
  return Math.round(y);
}

interface HangingLanyardRowProps {
  members: TeamMember[];
  variant: "leadership" | "vertical";
  columns: 1 | 2 | 3 | 4;
  flippedSlugs: ReadonlySet<string>;
  highlightedSlug: string | null;
  onToggleFlip: (slug: string) => void;
}

function HangingLanyardRow({
  members,
  variant,
  columns,
  flippedSlugs,
  highlightedSlug,
  onToggleFlip,
}: HangingLanyardRowProps) {
  const gridColsClass =
    columns === 1
      ? "grid-cols-1 max-w-[336px] mx-auto"
      : columns === 2
      ? "grid-cols-2 max-w-3xl mx-auto gap-10"
      : columns === 3
      ? "grid-cols-3 gap-6"
      : "grid-cols-4 gap-5";

  return (
    <div className="relative pt-1">
      {/* Delicate curved SVG wire spanning the width of the row */}
      <svg
        viewBox="0 0 1000 34"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[34px] w-full text-ink-muted/35 dark:text-ink-muted/45"
      >
        <path
          d="M 0 6 Q 500 28 1000 6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>

      <div className={`grid items-start ${gridColsClass}`}>
        {members.map((member, idx) => {
          const restTilt =
            columns === 1
              ? 0
              : columns === 2
              ? TWO_COL_TILTS[idx % TWO_COL_TILTS.length]
              : FOUR_COL_TILTS[idx % FOUR_COL_TILTS.length];
          const wireDrop = getWireDropPx(idx, columns);

          return (
            <div key={member.slug} style={{ paddingTop: `${wireDrop + 8}px` }}>
              <TeamCard
                member={member}
                variant={variant}
                mode="hanging"
                restTilt={restTilt}
                isFlipped={flippedSlugs.has(member.slug)}
                isHighlighted={highlightedSlug === member.slug}
                onToggleFlip={onToggleFlip}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}

interface MobileSwipeCarouselProps {
  members: TeamMember[];
  variant: "leadership" | "vertical";
  flippedSlugs: ReadonlySet<string>;
  highlightedSlug: string | null;
  onToggleFlip: (slug: string) => void;
}

function MobileSwipeCarousel({
  members,
  variant,
  flippedSlugs,
  highlightedSlug,
  onToggleFlip,
}: MobileSwipeCarouselProps) {
  return (
    <div className="-mx-4 px-4 lg:hidden">
      <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 pt-1 pb-3 no-scrollbar">
        {members.map((member) => (
          <TeamCard
            key={member.slug}
            member={member}
            variant={variant}
            mode="carousel"
            isFlipped={flippedSlugs.has(member.slug)}
            isHighlighted={highlightedSlug === member.slug}
            onToggleFlip={onToggleFlip}
          />
        ))}
      </div>
    </div>
  );
}

export function TeamDirectory({ members }: TeamDirectoryProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const selectedVertical = parseVerticalParam(
    searchParams.get("track") ?? searchParams.get("vertical")
  );
  const urlMemberSlug =
    searchParams.get("member") ?? searchParams.get("builder");

  const [searchQuery, setSearchQuery] = useState("");
  const [userFlippedSlugs, setUserFlippedSlugs] = useState<string[]>([]);
  const [dismissedUrlSlug, setDismissedUrlSlug] = useState<string | null>(null);
  const [expiredHighlightSlug, setExpiredHighlightSlug] = useState<
    string | null
  >(null);

  const deepLinkedMember = useMemo(() => {
    if (!urlMemberSlug) return null;
    return (
      members.find(
        (m) => m.slug === urlMemberSlug || m.id === urlMemberSlug
      ) ?? null
    );
  }, [members, urlMemberSlug]);

  const flippedSlugs = useMemo(() => {
    const next = new Set(userFlippedSlugs);
    if (deepLinkedMember && dismissedUrlSlug !== deepLinkedMember.slug) {
      next.add(deepLinkedMember.slug);
    }
    return next;
  }, [userFlippedSlugs, deepLinkedMember, dismissedUrlSlug]);

  const highlightedSlug =
    deepLinkedMember && expiredHighlightSlug !== deepLinkedMember.slug
      ? deepLinkedMember.slug
      : null;

  // When arriving via /team?member=<slug>, scroll to that card and clear highlight after a moment
  useEffect(() => {
    if (!deepLinkedMember) return;
    const slug = deepLinkedMember.slug;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const scrollTimer = window.setTimeout(() => {
      const candidates = Array.from(
        document.querySelectorAll<HTMLElement>(
          `[data-member-slug="${CSS.escape(slug)}"]`
        )
      );
      const visibleTarget = candidates.find((el) => {
        const rect = el.getBoundingClientRect();
        return rect.width > 0 && rect.height > 0;
      });
      visibleTarget?.scrollIntoView({
        behavior: prefersReducedMotion ? "instant" : "smooth",
        block: "center",
        inline: "center",
      });
    }, 120);

    const highlightTimer = window.setTimeout(() => {
      setExpiredHighlightSlug(slug);
    }, 2600);

    return () => {
      window.clearTimeout(scrollTimer);
      window.clearTimeout(highlightTimer);
    };
  }, [deepLinkedMember]);

  const syncUrl = useCallback(
    (nextVertical: VerticalFilter) => {
      const params = new URLSearchParams();
      if (nextVertical !== "All") params.set("track", nextVertical);
      const qs = params.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [pathname, router]
  );

  const handleSelectVertical = useCallback(
    (next: VerticalFilter) => {
      syncUrl(next);
    },
    [syncUrl]
  );

  const handleToggleFlip = useCallback(
    (slug: string) => {
      if (deepLinkedMember?.slug === slug && dismissedUrlSlug !== slug) {
        setDismissedUrlSlug(slug);
        setUserFlippedSlugs((prev) => prev.filter((item) => item !== slug));
        return;
      }
      setUserFlippedSlugs((prev) =>
        prev.includes(slug)
          ? prev.filter((item) => item !== slug)
          : [...prev, slug]
      );
    },
    [deepLinkedMember, dismissedUrlSlug]
  );

  const handleReset = useCallback(() => {
    setSearchQuery("");
    syncUrl("All");
  }, [syncUrl]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredMembers = useMemo(() => {
    return members.filter((member) => {
      if (selectedVertical !== "All" && member.vertical !== selectedVertical) {
        return false;
      }
      return matchesTeamSearch(member, normalizedQuery);
    });
  }, [members, selectedVertical, normalizedQuery]);

  const leadershipTeam = useMemo(
    () => filteredMembers.filter((member) => member.tier === "leadership"),
    [filteredMembers]
  );

  const verticalLeads = useMemo(
    () => filteredMembers.filter((member) => member.tier === "vertical"),
    [filteredMembers]
  );

  const showTwoTierSplit =
    selectedVertical === "All" && normalizedQuery.length === 0;

  return (
    <div className="space-y-5 lg:space-y-6">
      <TeamFilters
        selectedVertical={selectedVertical}
        searchQuery={searchQuery}
        totalCount={members.length}
        filteredCount={filteredMembers.length}
        onSelectVertical={handleSelectVertical}
        onSearchChange={setSearchQuery}
        onReset={handleReset}
      />

      {filteredMembers.length === 0 ? (
        <div className="flex flex-col items-center justify-center border-y border-dashed border-hairline py-16 text-center">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg border border-hairline bg-surface text-ink-muted">
            <SearchX className="h-5 w-5" aria-hidden="true" />
          </span>
          <h2 className="mt-4 text-lg font-bold tracking-tight text-ink">
            No matching team members
          </h2>
          <p className="mt-1.5 max-w-md text-sm text-ink-muted">
            Try clearing your search query or switching back to all chapter
            verticals.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="mt-6 inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#1A73E8] px-5 py-2.5 text-sm font-semibold text-white transition-transform duration-150 hover:bg-[#1557B0] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4285F4] dark:bg-[#669DF6] dark:text-[#0C0F14] dark:hover:bg-[#8AB4F8]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Reset filters</span>
          </button>
        </div>
      ) : showTwoTierSplit ? (
        <div className="space-y-8 lg:space-y-12">
          {/* Tier 1: Chapter Leadership (2 Core Organizers) */}
          <section
            aria-labelledby="leadership-team-heading"
            className="space-y-2.5 lg:space-y-2"
          >
            <div className="flex items-baseline justify-between gap-2">
              <h2
                id="leadership-team-heading"
                className="text-lg font-extrabold tracking-tight text-ink sm:text-xl"
              >
                <KineticText text="Chapter Leadership" mode="mount" />
              </h2>
              <div className="flex shrink-0 items-center gap-2">
                <span className="hidden whitespace-nowrap font-mono text-xs text-ink-muted lg:inline">
                  {`${leadershipTeam.length} organizers · Click any badge to flip`}
                </span>
                <span className="inline-flex items-center gap-1 whitespace-nowrap font-mono text-[11px] font-medium text-ink-muted lg:hidden">
                  <span>Swipe</span>
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </span>
              </div>
            </div>

            <MobileSwipeCarousel
              members={leadershipTeam}
              variant="leadership"
              flippedSlugs={flippedSlugs}
              highlightedSlug={highlightedSlug}
              onToggleFlip={handleToggleFlip}
            />

            <div className="hidden lg:block">
              <HangingLanyardRow
                members={leadershipTeam}
                variant="leadership"
                columns={2}
                flippedSlugs={flippedSlugs}
                highlightedSlug={highlightedSlug}
                onToggleFlip={handleToggleFlip}
              />
            </div>
          </section>

          {/* Tier 2: Vertical Leads (4 Core Track Leads — 1 per track) */}
          <ScrollStage>
            <section
              aria-labelledby="vertical-leads-heading"
              className="space-y-2.5 lg:space-y-3"
            >
              <div className="flex items-baseline justify-between gap-2">
                <h2
                  id="vertical-leads-heading"
                  className="text-lg font-extrabold tracking-tight text-ink sm:text-xl"
                >
                  <KineticText text="Vertical Leads" />
                </h2>
                <div className="flex shrink-0 items-center gap-2">
                  <span className="hidden whitespace-nowrap font-mono text-xs text-ink-muted lg:inline">
                    {`${verticalLeads.length} leads · 1 per vertical`}
                  </span>
                  <span className="inline-flex items-center gap-1 whitespace-nowrap font-mono text-[11px] font-medium text-ink-muted lg:hidden">
                    <span>Swipe</span>
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </span>
                </div>
              </div>

              <MobileSwipeCarousel
                members={verticalLeads}
                variant="vertical"
                flippedSlugs={flippedSlugs}
                highlightedSlug={highlightedSlug}
                onToggleFlip={handleToggleFlip}
              />

              <div className="hidden lg:block">
                <HangingLanyardRow
                  members={verticalLeads}
                  variant="vertical"
                  columns={4}
                  flippedSlugs={flippedSlugs}
                  highlightedSlug={highlightedSlug}
                  onToggleFlip={handleToggleFlip}
                />
              </div>
            </section>
          </ScrollStage>
        </div>
      ) : (
        <section className="space-y-3 lg:space-y-4">
          <div className="flex items-baseline justify-between gap-2">
            <p className="font-mono text-xs text-ink-muted">
              {`${filteredMembers.length} ${
                filteredMembers.length === 1 ? "member" : "members"
              }`}
            </p>
            {filteredMembers.length > 1 && (
              <span className="inline-flex items-center gap-1 whitespace-nowrap font-mono text-[11px] font-medium text-ink-muted lg:hidden">
                <span>Swipe</span>
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </span>
            )}
          </div>

          <MobileSwipeCarousel
            members={filteredMembers}
            variant="vertical"
            flippedSlugs={flippedSlugs}
            highlightedSlug={highlightedSlug}
            onToggleFlip={handleToggleFlip}
          />

          <div className="hidden lg:block">
            <HangingLanyardRow
              members={filteredMembers}
              variant={filteredMembers.length <= 2 ? "leadership" : "vertical"}
              columns={Math.min(filteredMembers.length, 4) as 1 | 2 | 3 | 4}
              flippedSlugs={flippedSlugs}
              highlightedSlug={highlightedSlug}
              onToggleFlip={handleToggleFlip}
            />
          </div>
        </section>
      )}
    </div>
  );
}
