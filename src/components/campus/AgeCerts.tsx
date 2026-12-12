import { Link } from "@tanstack/react-router";
import { Award } from "lucide-react";
import type { ReactNode } from "react";
import { AGE_CERTS } from "@/lib/certily";
import { PHOTOS } from "@/components/campus/AgeSkills";
import fallbackPathway from "@/assets/certily/hero-teens-robot.png";
import liveClass from "@/assets/certily/step-2-learn-live.png"; 

// Drop-in photo for the pathway card: add pre-pathway (.png, .webp or .jpg) to src/assets/certily/.
const pathwayFiles = import.meta.glob("@/assets/certily/pre-pathway.{png,webp,jpg}", {
  eager: true,
  import: "default",
}) as Record<string, string>;
const PATHWAY_PHOTOS: Record<string, string> = {
  "pre-elementary": Object.values(pathwayFiles)[0] ?? fallbackPathway,
    elementary: liveClass,
};

function Label({ children }: { children: ReactNode }) {
  return (
    <p className="mt-4 text-[9px] font-bold uppercase tracking-[0.14em] text-[#8E8BB0]">{children}</p>
  );
}

export function AgeCertsSection({ slug }: { slug: string }) {
  const data = AGE_CERTS[slug];
  const photos = PHOTOS[slug];
  if (!data || !photos) return null;

  return (
    <section className="bg-[#F5F3FF] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em]" style={{ color: data.ink }}>The certifications</p>
        <h2 className="mt-3 max-w-2xl font-display text-3xl font-extrabold leading-tight tracking-tight text-[#0D0C1D] sm:text-4xl">
          {data.title}
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#5A5872] sm:text-base">{data.intro}</p>

        <div className="cert-cards mt-10">
          {data.items.map((c, i) => (
            <article
              key={c.code}
              id={c.code.toLowerCase()}
              className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-[0_14px_36px_-20px_rgba(15,21,51,0.35)]"
              style={{ border: "1px solid #EEEBFA", scrollMarginTop: 90 }}
            >
              <div className="relative">
                <img
                  src={photos[i]}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="w-full object-cover"
                  style={{ aspectRatio: "2.1 / 1" }}
                />
                <span
                  className="absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-extrabold"
                  style={{ backgroundColor: data.accent, color: data.badgeText }}
                >
                  {c.code}
                </span>
                <span className="absolute right-3 top-3 rounded-full bg-[#1A1145]/80 px-2.5 py-1 text-[10px] font-bold text-white">
                  {data.hours}
                </span>
              </div>
              <div className="h-1" style={{ backgroundColor: data.accent }} />

              <div className="flex flex-1 flex-col p-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.14em]" style={{ color: data.ink }}>
                  {data.eyebrow} · {c.code}
                </p>
                <h3 className="mt-1.5 font-display text-[18px] font-extrabold leading-snug text-[#0D0C1D]">
                  {c.title}
                </h3>

                <Label>Purpose</Label>
                <p className="mt-1 text-[12.5px] leading-relaxed text-[#5A5872]">{c.purpose}</p>

                <Label>{c.modules.length} modules</Label>
                <ol className="mt-2 space-y-1.5">
                  {c.modules.map((m, n) => (
                    <li key={m} className="flex items-start gap-2 text-[12.5px] leading-snug text-[#0D0C1D]">
                      <span
                        className="mt-px flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[9px] font-extrabold"
                        style={{ backgroundColor: data.accent, color: data.badgeText }}
                      >
                        {n + 1}
                      </span>
                      {m}
                    </li>
                  ))}
                </ol>

                {c.outcomes && (
                  <>
                    <Label>Learning outcomes</Label>
                    <p className="mt-1 text-[12.5px] leading-relaxed text-[#5A5872]">{c.outcomes}</p>
                  </>
                )}

                <Label>Skills you’ll build</Label>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {c.skills.map((s) => (
                    <span
                      key={s}
                      className="rounded-md px-2 py-1 text-[10.5px] font-semibold"
                      style={{ backgroundColor: data.tint, color: data.ink }}
                    >
                      {s}
                    </span>
                  ))}
                </div>

                <Label>Assessment evidence</Label>
                <p className="mt-1 text-[12.5px] leading-relaxed text-[#5A5872]">{c.evidence}</p>

                <div
                  className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2.5 rounded-lg p-3"
                  style={{ backgroundColor: data.tint, border: `1px solid ${data.line}` }}
                >
                  {[
                    ["For", c.forWho],
                    ["Prerequisites", c.prerequisites],
                    ["Time", data.time],
                    ["To pass", data.toPass],
                  ].map(([k, v]) => (
                    <div key={k}>
                      <p className="text-[8px] font-bold uppercase tracking-[0.14em] text-[#8E8BB0]">{k}</p>
                      <p className="mt-0.5 text-[10.5px] font-semibold leading-snug text-[#0D0C1D]">{v}</p>
                    </div>
                  ))}
                </div>

                <p className="mt-3 flex items-center gap-1.5 text-[11px] font-semibold text-[#0D0C1D]">
                  <Award className="h-3.5 w-3.5" style={{ color: data.ink }} />
                  Certificate issued via Certifier
                </p>

                {/* Temporary target: change when /certifications/{code-title} pages exist */}
                <Link
                  to="/learning"
                  search={{ stage: data.stage }}
                  hash="courses-section"
                  className="mt-auto pt-4 text-[12.5px] font-bold"
                  style={{ color: data.ink }}
                >
                  View certification →
                </Link>
              </div>
            </article>
          ))}

          {/* Full pathway card */}
          <article
            className="flex flex-col overflow-hidden rounded-2xl"
            style={{ backgroundColor: data.pathwayBg ?? "#FFF1EB", border: `1px solid ${data.line}` }}
          >
            <img
              src={PATHWAY_PHOTOS[slug]}
              alt=""
              loading="lazy"
              decoding="async"
              className="w-full object-cover"
              style={{ aspectRatio: "2.1 / 1" }}
            />
            <div className="h-1" style={{ backgroundColor: data.accent }} />
            <div className="flex flex-1 flex-col p-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.14em]" style={{ color: data.ink }}>
                {data.pathway.eyebrow}
              </p>
              <h3 className="mt-1.5 font-display text-[18px] font-extrabold leading-snug text-[#0D0C1D]">
                {data.pathway.title}
              </h3>
              <p className="mt-2 text-[12.5px] leading-relaxed text-[#5A5872]">{data.pathway.body}</p>
              <span className="mt-3 inline-block self-start rounded-md border border-[#F2CF5B] bg-[#FFF3C4] px-2 py-1 text-[9px] font-bold uppercase tracking-wide text-[#7A5A00]">
                Price placeholder
              </span>
              {/* Temporary target: change to /pathways when it exists */}
              <Link
                to="/learning"
                search={{ stage: data.stage }}
                hash="courses-section"
                className="mt-5 inline-flex h-11 items-center self-start rounded-full bg-[#0F0E1A] px-6 text-[13px] font-bold text-white transition-colors hover:bg-[#1C1B33]"
              >
                {data.pathway.button}
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}