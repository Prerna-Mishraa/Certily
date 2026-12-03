import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { AGE_CARDS, AGE_GROUPS } from "@/lib/certily";
import { getPathwayThumbnail } from "@/lib/pathways";

export function AgeGroupsSection() {
  return (
    <section className="bg-white pb-20 pt-14 sm:pt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#5B4CF5]">Who is learning?</p>
        <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#0D0C1D] sm:text-4xl">
          Choose an age group to see their skills
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#5A5872] sm:text-base">
          Six age groups, five skill certifications each. Every group has its own colour, so it is easy to find
          your way.
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          {AGE_GROUPS.map((g) => (
            <span key={g.label} className={cn("rounded-full px-3.5 py-1.5 text-xs font-bold", g.cls)}>
              {g.label}
            </span>
          ))}
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {AGE_CARDS.map((card) => (
            <Link
              key={card.id}
              to="/learning"
              search={{ stage: card.id }}
              hash="courses-section"
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#E4E2F0] bg-white shadow-[0_10px_30px_-18px_rgba(15,21,51,0.25)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_44px_-18px_rgba(15,21,51,0.32)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B4CF5]"
            >
              <div className="relative aspect-[16/9] overflow-hidden">
                <img
                  src={getPathwayThumbnail(card.id)}
                  alt={`${card.label} learners`}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span
                  className="absolute left-3 top-3 rounded-full px-2.5 py-1 text-[10px] font-bold"
                  style={{ backgroundColor: card.accent, color: card.badgeText }}
                >
                  {card.badge}
                </span>
              </div>
              <div className="h-[3px]" style={{ backgroundColor: card.accent }} />

              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-lg font-bold text-[#0D0C1D]">{card.label}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[#5A5872]">{card.desc}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {card.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-md px-2 py-1 text-[11px] font-semibold"
                      style={{ backgroundColor: card.tint, color: card.ink }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <span
                  className="mt-auto inline-flex items-center gap-1 pt-4 text-[13px] font-bold"
                  style={{ color: card.ink }}
                >
                  Explore 5 certifications{" "}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}