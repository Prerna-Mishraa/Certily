import { Check, Heart } from "lucide-react";
import { cn } from "@/lib/utils";
import { AGE_GROUPS } from "@/lib/certily";

const STATS = [
  { value: "6", label: "age groups", color: "text-[#FF6B4A]" },
  { value: "30", label: "skill certifications", color: "text-[#FDB92F]" },
  { value: "20 h", label: "each, live + project", color: "text-[#2DD4BF]" },
];

export function StatsBand() {
  return (
    <section aria-label="Certily at a glance" className="bg-[#1A1145] text-white">
      <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Left: numbers */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            {STATS.map((s, i) => (
              <div key={s.label} className="flex items-center gap-x-5">
                <div className="flex items-baseline gap-2">
                  <span className={cn("font-display text-2xl font-extrabold sm:text-[28px]", s.color)}>
                    {s.value}
                  </span>
                  <span className="text-xs font-semibold sm:text-[13px]">{s.label}</span>
                </div>
                {i < STATS.length - 1 && (
                  <span className="text-white/30" aria-hidden>
                    ·
                  </span>
                )}
              </div>
            ))}
          </div>

          {/* Right: what you get */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold sm:text-[13px]">
            <span className="text-white/30" aria-hidden>
              →
            </span>
            <span className="inline-flex items-center gap-2">
              <Check className="h-4 w-4 text-[#2DD4BF]" /> Certificate via Certifier
            </span>
            <span className="text-white/30" aria-hidden>
              +
            </span>
            <span className="inline-flex items-center gap-2">
              <Heart className="h-4 w-4 fill-[#8B5CF6] text-[#8B5CF6]" /> Personalised Tutor
            </span>
          </div>
        </div>

        {/* Age groups row */}
        <div className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/50">The 6 age groups</p>
          <div className="flex flex-wrap gap-2 sm:justify-end">
            {AGE_GROUPS.map((g) => (
              <span key={g.label} className={cn("rounded-full px-3.5 py-1.5 text-xs font-bold", g.cls)}>
                {g.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}