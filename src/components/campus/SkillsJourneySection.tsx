import { JOURNEY } from "@/lib/certily";
import { getPathwayThumbnail } from "@/lib/pathways";

// One height per step, so the columns climb like stairs.
const HEIGHTS = [
  "min-h-[200px]",
  "min-h-[235px]",
  "min-h-[270px]",
  "min-h-[305px]",
  "min-h-[340px]",
  "min-h-[375px]",
];

export function SkillsJourneySection() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#5B4CF5]">The skills journey</p>
        <h2 className="mt-3 max-w-xl font-display text-3xl font-extrabold tracking-tight text-[#0D0C1D] sm:text-4xl">
          Grow from first patterns to professional AI
        </h2>
        <p className="mt-3 text-sm text-[#5A5872] sm:text-base">
          Each age group builds on the last. Join at any stage, or keep climbing.
        </p>

        {/* scrolls sideways on small screens */}
        <div className="no-scrollbar mt-8 overflow-x-auto pb-2 pt-6">
          <div className="min-w-[860px]">
            <div className="flex items-end gap-3">
              {JOURNEY.map((j, i) => (
                <div
                  key={j.id}
                  className={`relative flex-1 rounded-t-2xl px-3.5 pb-5 pt-9 ${HEIGHTS[i]}`}
                  style={{ backgroundColor: j.color, color: j.text }}
                >
                  <img
                    src={getPathwayThumbnail(j.id)}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="absolute -top-5 left-3.5 h-11 w-11 rounded-full border-2 border-white object-cover shadow-md"
                  />
                  <h3 className="font-display text-[13px] font-extrabold leading-tight">{j.label}</h3>
                  <p className="mt-0.5 text-[10px] font-medium opacity-80">{j.grade}</p>
                  <ul className="mt-3 space-y-1.5 text-[11px] font-semibold leading-snug">
                    {j.skills.map((s) => (
                      <li key={s} className="flex gap-1.5">
                        <span aria-hidden className="text-[9px] leading-[1.6]">✦</span>
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* climbing arrow */}
            <div className="relative mt-3 h-1.5 rounded-full bg-[linear-gradient(90deg,#FF6B4A,#FDB92F,#14B8A6,#2F6BFF,#8B5CF6,#0F5C4A)]">
              <span className="absolute right-0 top-1/2 h-0 w-0 -translate-y-1/2 border-y-[7px] border-l-[12px] border-y-transparent border-l-[#0F5C4A]" />
            </div>
            <div className="mt-2 flex justify-between text-[11px] font-semibold text-[#5A5872]">
              <span>Nursery</span>
              <span>Professional</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}