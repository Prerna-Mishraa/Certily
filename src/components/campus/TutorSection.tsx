import { Check } from "lucide-react";
import stepLive from "@/assets/certily/step-2-learn-live.png";

// Optional mascot: shows once src/assets/certily/tutor-robot.png (or .webp) exists.
const robotFiles = import.meta.glob("@/assets/certily/tutor-robot.{png,webp}", {
  eager: true,
  import: "default",
}) as Record<string, string>;
const robotSrc = Object.values(robotFiles)[0];

const BULLETS = [
  "Support matched to each learner’s pace and progress",
  "Help with practice, questions and project work between classes",
  "Keeps learners on track towards their certificate",
];

export function TutorSection() {
  return (
    <section className="overflow-hidden bg-[#F5F3FF] py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20">
        {/* LEFT: photo, chat card, mascot */}
        <div className="relative mx-auto w-full max-w-[520px] pb-10 lg:mx-0">
          <img
            src={stepLive}
            alt="A learner waving to her tutor and classmates on a live video class"
            loading="lazy"
            decoding="async"
            className="aspect-[1.08/1] w-full rounded-3xl object-cover shadow-[0_24px_60px_-28px_rgba(15,21,51,0.4)]"
          />

          <div className="absolute bottom-0 left-4 w-[64%] rounded-2xl bg-white p-4 shadow-[0_20px_50px_-20px_rgba(15,21,51,0.35)] sm:left-5">
            <p className="text-[13px] font-bold text-[#0D0C1D]">Personalised Tutor</p>
            <p className="mt-2.5 rounded-xl bg-[#F3F1FF] px-3.5 py-2.5 text-[12.5px] leading-snug text-[#0D0C1D]">
              You’ve nailed loops! Ready to try functions at your own pace?
            </p>
            <p className="ml-auto mt-2 w-[82%] rounded-xl bg-[#5B4CF5] px-3.5 py-2.5 text-[12.5px] leading-snug text-white">
              Yes, show me an example 🙌
            </p>
            <p className="mt-2.5 text-[9.5px] text-[#5A5872]">Illustrative. Tutor format TBC.</p>
          </div>

          {robotSrc && (
            <img
              src={robotSrc}
              alt=""
              loading="lazy"
              decoding="async"
              className="pointer-events-none absolute -right-1 bottom-0 w-[28%] lg:-right-8"
            />
          )}
        </div>

        {/* RIGHT: text */}
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#C2410C]">Personalised Tutor</p>
          <h2 className="mt-3 max-w-md font-display text-3xl font-extrabold leading-tight tracking-tight text-[#0D0C1D] sm:text-4xl">
            Guidance that adapts to every learner’s pace
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#5A5872] sm:text-base">
            Alongside live classes, each learner gets a Personalised Tutor: personalised guidance and support that
            adapts to their pace, helping them practise, get unstuck and keep moving towards their project and
            certificate.
          </p>

          <ul className="mt-6 space-y-3">
            {BULLETS.map((b) => (
              <li key={b} className="flex items-center gap-3 text-sm text-[#0D0C1D]">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#DDF7F3]">
                  <Check className="h-3.5 w-3.5 text-[#0F9F8F]" />
                </span>
                {b}
              </li>
            ))}
          </ul>

          <p className="mt-5 flex flex-wrap items-center gap-2 text-xs text-[#5A5872]">
            Tutor format, availability and access details:
            <span className="rounded-md border border-dashed border-[#E2B93B] bg-[#FFF3C4] px-2 py-0.5 text-[11px] font-bold text-[#7A5A00]">
              TBC
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}