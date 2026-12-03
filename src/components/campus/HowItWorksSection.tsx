import { cn } from "@/lib/utils";
import { AGE_GROUPS, STEPS } from "@/lib/certily";
import stepChoose from "@/assets/certily/step-1-choose.png";
import stepLive from "@/assets/certily/step-2-learn-live.png";
import stepCertificate from "@/assets/certily/step-3-certificate.png";

const STEP_IMAGES = [stepChoose, stepLive, stepCertificate];

export function HowItWorksSection() {
  return (
    <section className="bg-[#F4F2FF] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="text-center text-[11px] font-bold uppercase tracking-[0.18em] text-[#5B4CF5]">How it works</p>
        <h2 className="mt-3 text-center font-display text-3xl font-extrabold tracking-tight text-[#0D0C1D] sm:text-4xl">
          Three simple steps to a certified skill
        </h2>
        <p className="mt-3 text-center text-sm text-[#5A5872] sm:text-base">
          The same clear journey for every one of our 30 certifications.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <article
              key={s.num}
              className="overflow-hidden rounded-2xl bg-white shadow-[0_18px_40px_-22px_rgba(15,21,51,0.3)]"
            >
              <div className="relative aspect-[16/9]">
                <img
                  src={STEP_IMAGES[i]}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <span
                  className="absolute -bottom-4 left-5 flex h-9 w-9 items-center justify-center rounded-lg font-display text-base font-extrabold text-white shadow-md"
                  style={{ backgroundColor: s.color }}
                >
                  {s.num}
                </span>
              </div>
              <div className="px-5 pb-6 pt-8">
                <h3 className="font-display text-lg font-bold text-[#0D0C1D]">{s.title}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-[#5A5872]">{s.body}</p>
                {s.showChips && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {AGE_GROUPS.map((g) => (
                      <span key={g.label} className={cn("rounded-full px-2.5 py-1 text-[10px] font-bold", g.cls)}>
                        {g.label}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}