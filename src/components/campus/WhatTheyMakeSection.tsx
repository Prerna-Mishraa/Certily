import { MAKES } from "@/lib/certily";
import { getPathwayThumbnail } from "@/lib/pathways";
import heroKids from "@/assets/certily/hero-kids-floor.png";
import heroMain from "@/assets/certily/hero-main.png";
import heroTeens from "@/assets/certily/hero-teens-robot.png";
import stepChoose from "@/assets/certily/step-1-choose.png";

// Stand-in photos, in the same order as MAKES. Swap for the real ones when ready.
const MAKE_IMAGES = [
  heroKids,
  stepChoose,
  heroMain,
  heroTeens,
  getPathwayThumbnail("high"),
  getPathwayThumbnail("professional"),
];

export function WhatTheyMakeSection() {
  return (
    <section className="bg-[linear-gradient(135deg,#5B4CF5_0%,#8F4FE5_30%,#E8478B_65%,#FF7A59_100%)] py-16 text-white sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/90">What your child will make</p>
        <h2 className="mt-3 max-w-xl font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
          Every certification ends with something real
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/90 sm:text-base">
          A picture algorithm, a working game, a data story, a prototype, a capstone. Learners present it, explain
          it and keep it in their portfolio.
        </p>

        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MAKES.map((m, i) => (
            <figure
              key={m.caption}
              className="relative aspect-[16/10] overflow-hidden rounded-2xl shadow-[0_18px_40px_-20px_rgba(15,21,51,0.55)] ring-1 ring-white/20"
            >
              <img
                src={MAKE_IMAGES[i]}
                alt={m.caption}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
              <span
                className="absolute left-3 top-3 rounded-full px-2.5 py-1 text-[10px] font-bold"
                style={{ backgroundColor: m.color, color: m.text }}
              >
                {m.badge}
              </span>
              <figcaption className="absolute inset-x-3 bottom-3 rounded-xl bg-white/95 px-4 py-2.5 text-[13px] font-bold text-[#0D0C1D] shadow-md">
                {m.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}