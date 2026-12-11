import { useState } from "react";
import type { ReactNode } from "react";
import { Minus, Plus } from "lucide-react";

// Optional mascot: shows once src/assets/certily/tutor-robot.png (or .webp) exists.
const robotFiles = import.meta.glob("@/assets/certily/tutor-robot.{png,webp}", {
  eager: true,
  import: "default",
}) as Record<string, string>;
const robotSrc = Object.values(robotFiles)[0];

export type FaqItem = { q: string; a: ReactNode; tbc?: boolean };

const FAQS: FaqItem[] = [
  {
    q: "What is Certcia?",
    a: "A skill-based AI and coding academy for six age groups (Pre-elementary, Elementary, Middle School, High School, College & Universities and Professional), with 30 certifications in total.",
  },
  {
    q: "How long is each certification?",
    a: "20 hours over six weeks: 14 facilitator-led, 4 self-paced and 2 on a project or capstone.",
  },
  {
    q: "Who issues the certificate?",
    a: "Certificates are issued via Certifier as verifiable digital credentials that learners can share, for example on LinkedIn or in a portfolio.",
  },
  {
    q: "What is the Personalised Tutor?",
    a: "Personalised guidance and support that adapts to each learner’s pace. Format and access details:",
    tbc: true,
  },
  {
    q: "Do we have to buy a full pathway?",
    a: "No. Each certification can be bought and completed on its own.",
  },
];

function TbcChip() {
  return (
    <span className="ml-1 rounded border border-[#F2CF5B] bg-[#FFF3C4] px-1.5 py-0.5 text-[9px] font-bold text-[#7A5A00]">
      TBC
    </span>
  );
}

export function FaqSection({
  title = "Questions parents ask first",
  faqs = FAQS,
}: {
  title?: string;
  faqs?: FaqItem[];
}) {
  // all questions start open, as in the design
  const [open, setOpen] = useState<number[]>(faqs.map((_, i) => i));
  const toggle = (i: number) =>
    setOpen((cur) => (cur.includes(i) ? cur.filter((n) => n !== i) : [...cur, i]));

  return (
    <section className="bg-[#F5F3FF] py-16 sm:py-20">
      <div className="faq-layout mx-auto max-w-7xl px-4 sm:px-6">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#4F3BE0]">FAQ</p>
          <h2 className="mt-3 max-w-xs font-display text-3xl font-extrabold leading-tight tracking-tight text-[#0D0C1D] sm:text-4xl">
            {title}
          </h2>
          {robotSrc && (
            <img
              src={robotSrc}
              alt=""
              loading="lazy"
              decoding="async"
              className="mt-6 h-auto"
              style={{ width: 120 }}
            />
          )}
        </div>

        <div className="space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open.includes(i);
            return (
              <div
                key={f.q}
                className="rounded-xl bg-white shadow-[0_6px_20px_-14px_rgba(15,21,51,0.35)]"
                style={{ borderLeft: "3px solid #5B4CF5" }}
              >
                <button
                  type="button"
                  onClick={() => toggle(i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-4 py-3 text-left"
                >
                  <span className="text-[13px] font-bold text-[#0D0C1D]">{f.q}</span>
                  {isOpen ? (
                    <Minus className="h-3.5 w-3.5 shrink-0 text-[#5A5872]" />
                  ) : (
                    <Plus className="h-3.5 w-3.5 shrink-0 text-[#5A5872]" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-4 pb-3.5 text-xs leading-relaxed text-[#5A5872]">
                    {f.a}
                    {f.tbc && <TbcChip />}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}