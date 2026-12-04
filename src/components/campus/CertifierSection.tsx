import { Award, Check, Share2 } from "lucide-react";
import type { ReactNode } from "react";
import logoImg from "@/assets/certily/logo.png";
import certifierLogo from "@/assets/certily/certifier-logo.png";

const POINTS: { icon: ReactNode; title: string; body: string }[] = [
  {
    icon: <Award className="h-5 w-5 text-[#FDB92F]" />,
    title: "One per certification",
    body: "Each of the 30 certifications is issued separately.",
  },
  {
    icon: <Check className="h-5 w-5 text-[#2DD4BF]" />,
    title: "Verifiable",
    body: "A digital credential others can check.",
  },
  {
    icon: <Share2 className="h-5 w-5 text-[#FF8A65]" />,
    title: "Shareable",
    body: "LinkedIn, portfolios and school applications.",
  },
];

function SampleChip({ children }: { children: ReactNode }) {
  return (
    <span className="rounded border border-[#F2CF5B] bg-[#FFF3C4] px-2 py-0.5 text-[9px] font-bold text-[#7A5A00]">
      {children}
    </span>
  );
}

export function CertifierSection() {
  return (
    <section className="relative overflow-hidden bg-[#100F2E] py-16 text-white sm:py-24">
      <div className="absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,#FF6B4A,#FDB92F,#14B8A6,#2F6BFF,#8B5CF6)]" />
      <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#5B4CF5]/30 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
        {/* LEFT */}
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#B9B2FF]">Certified by Certifier</p>
          <h2 className="mt-3 max-w-md font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
            Every certificate is a verifiable digital credential
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/75 sm:text-base">
            When a learner passes a certification, Certily issues their certificate through{" "}
            <strong className="font-semibold text-white">Certifier</strong> as a verifiable digital credential.
            Learners can share it on LinkedIn, add it to a portfolio or send it to a school, so anyone can check it
            is genuine.
          </p>

          <div className="mt-7 grid gap-3 sm:grid-cols-3">
            {POINTS.map((p) => (
              <div key={p.title} className="rounded-xl border border-white/10 bg-[#1B1850] p-4">
                {p.icon}
                <p className="mt-3 text-[13px] font-bold">{p.title}</p>
                <p className="mt-1 text-[11.5px] leading-relaxed text-white/60">{p.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 inline-flex items-center gap-3 rounded-xl border border-white/15 bg-[#1B1850] px-3.5 py-2">
            <span className="text-[8px] font-semibold uppercase leading-tight tracking-[0.12em] text-white/80">
              Certificates
              <br />
              issued via
            </span>
            <img src={certifierLogo} alt="Certifier" className="h-3.5 w-auto" />
          </div>
        </div>

        {/* RIGHT: sample certificate */}
        <div>
          <div className="rounded-3xl bg-white p-2.5 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.65)]">
            <div className="rounded-2xl border border-[#E4DFFF] bg-gradient-to-b from-white to-[#F1EEFF] p-5 text-[#0D0C1D] sm:p-6">
              <div className="h-1.5 rounded-full bg-[linear-gradient(90deg,#FF6B4A,#FDB92F,#14B8A6,#2F6BFF,#8B5CF6,#0F5C4A)]" />

              <div className="mt-5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <img src={logoImg} alt="" className="h-7 w-7 rounded-lg object-cover" />
                  <span className="font-display text-lg font-extrabold">Certily</span>
                </div>
                <div className="flex items-center gap-2 rounded-lg bg-[#1F1B5C] px-3 py-1.5">
                  <span className="text-[8px] font-bold uppercase tracking-[0.12em] text-white/85">Issued via</span>
                  <img src={certifierLogo} alt="Certifier" className="h-3.5 w-auto" />
                </div>
              </div>

              <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.16em] text-[#5A5872]">
                Certificate of achievement · Sample
              </p>
              <p className="mt-2 font-display text-3xl font-extrabold sm:text-[32px]">[Learner name]</p>
              <p className="mt-1 text-xs text-[#5A5872]">has successfully completed the 20-hour skill certification</p>
              <p className="mt-3 font-display text-base font-bold leading-snug text-[#4F3BE0] sm:text-[17px]">
                M1 · Python Foundations and Computational Thinking
              </p>
              <p className="mt-2 text-[10.5px] leading-relaxed text-[#5A5872]">
                Middle School · 14 h live · 4 h self-paced · 2 h project · rubric ≥ 70% · responsible-use check ✓
              </p>

              <div className="mt-6 flex items-end justify-between gap-4">
                <div>
                  <p className="text-[11px] font-bold">Verifiable digital credential</p>
                  <p className="mt-1.5 flex flex-wrap items-center gap-1.5 text-[10px] text-[#5A5872]">
                    Credential ID <SampleChip>SAMPLE</SampleChip> · Issue date <SampleChip>SAMPLE</SampleChip>
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  <span
                    aria-hidden
                    className="h-11 w-11 rounded-sm border border-[#E4DFFF]"
                    style={{
                      backgroundImage: "conic-gradient(#111 25%, #fff 0 50%, #111 0 75%, #fff 0)",
                      backgroundSize: "9px 9px",
                    }}
                  />
                  <span
                    className="flex h-16 w-16 items-center justify-center rounded-full p-[5px]"
                    style={{ background: "conic-gradient(#FF6B4A, #FDB92F, #14B8A6, #2F6BFF, #8B5CF6, #FF6B4A)" }}
                  >
                    <span className="flex h-full w-full items-center justify-center rounded-full bg-white text-center text-[8px] font-extrabold leading-tight tracking-wide text-[#4F3BE0]">
                      SKILL
                      <br />
                      CERTIFIED
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </div>
          <p className="mt-3 text-[11px] text-[#8E8BB0]">
            Sample certificate design for illustration. Final layout is set in Certifier.
          </p>
        </div>
      </div>
    </section>
  );
}