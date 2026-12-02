import { Link } from "@tanstack/react-router";
import { Award, Clock, Heart } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import heroMain from "@/assets/certily/hero-main.png";
import heroTeens from "@/assets/certily/hero-teens-robot.png";
import heroKids from "@/assets/certily/hero-kids-floor.png";
import certifierLogo from "@/assets/certily/certifier-logo.png";
import { AGE_GROUPS } from "@/lib/certily";

const FACTS = [
  { label: "30 certifications", cls: "border-[#FDB92F]" },
  { label: "20 hours each", cls: "border-[#14B8A6]" },
  { label: "Live classes + real project", cls: "border-[#2F6BFF]" },
];

function FloatCard({
  icon,
  iconBg,
  title,
  subtitle,
  className,
}: {
  icon: ReactNode;
  iconBg: string;
  title: string;
  subtitle: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "absolute z-20 flex items-center gap-2.5 whitespace-nowrap rounded-2xl bg-white px-3 py-2.5 shadow-[0_16px_40px_-14px_rgba(15,21,51,0.28)] sm:gap-3 sm:px-4 sm:py-3",
        className,
      )}
    >
      <span className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white sm:h-10 sm:w-10", iconBg)}>
        {icon}
      </span>
      <span className="leading-tight">
        <span className="block text-[12px] font-bold text-[#0D0C1D] sm:text-[13px]">{title}</span>
        <span className="block text-[11px] text-[#5A5872] sm:text-xs">{subtitle}</span>
      </span>
    </div>
  );
}

export function HeroSection() {
  return (
    <section
      data-v-section="hero"
      className="relative overflow-hidden bg-white pb-16 pt-24 sm:pt-28 lg:pb-24 lg:pt-32"
    >
      {/* soft background glows */}
      <div className="pointer-events-none absolute -right-24 top-10 h-96 w-96 rounded-full bg-[#7C6FF7]/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-[#FDB92F]/15 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-8">
        {/* LEFT */}
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E4E2F0] bg-white py-1.5 pl-1.5 pr-4 shadow-sm">
            <span className="rounded-full bg-gradient-to-r from-[#FF6B4A] via-[#C026D3] to-[#5B4CF5] px-3 py-1 text-[11px] font-bold text-white">
              Skill-based academy
            </span>
            <span className="text-xs font-semibold text-[#0D0C1D]">Nursery → Professionals</span>
          </div>

          <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-[#0D0C1D] sm:text-5xl xl:text-[3.6rem]">
            Real AI & coding{" "}
            <span className="bg-gradient-to-r from-[#F43F5E] via-[#8B5CF6] to-[#3B82F6] bg-clip-text text-transparent">
              skills
            </span>{" "}
            for every age, from Nursery to Professionals
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#5A5872] sm:text-lg">
            Certily is a skill-based academy. Learners build real AI, coding and data skills in live classes,
            make a real project, and earn a{" "}
            <strong className="font-semibold text-[#0D0C1D]">verifiable certificate issued via Certifier</strong>,
            with a <strong className="font-semibold text-[#0D0C1D]">Personalised Tutor</strong> supporting them at
            their own pace.
          </p>

          <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.14em] text-[#5A5872]">6 age groups</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {AGE_GROUPS.map((g) => (
              <span key={g.label} className={cn("rounded-full px-3.5 py-1.5 text-xs font-bold", g.cls)}>
                {g.label}
              </span>
            ))}
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            {FACTS.map((f) => (
              <span
                key={f.label}
                className={cn(
                  "rounded-full border-[1.5px] bg-white px-3.5 py-1.5 text-xs font-bold text-[#0D0C1D]",
                  f.cls,
                )}
              >
                {f.label}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/learning/select"
              className="inline-flex h-12 items-center rounded-full bg-[#5B4CF5] px-7 text-sm font-bold text-white shadow-[0_12px_30px_-12px_rgba(91,76,245,0.6)] transition-all hover:bg-[#4A3BE8]"
            >
              Find the right certification
            </Link>
            <Link
              to="/certcia-way"
              className="inline-flex h-12 items-center rounded-full border border-[#E4E2F0] bg-white px-7 text-sm font-bold text-[#0D0C1D] transition-colors hover:bg-[#F7F8FC]"
            >
              See how it works
            </Link>
          </div>

          <div className="mt-8 inline-flex items-center gap-3 rounded-xl bg-[#0F0E1A] px-4 py-2.5">
            <span className="text-[9px] font-semibold uppercase leading-tight tracking-[0.12em] text-white/80">
              Certificates
              <br />
              issued via
            </span>
            <img src={certifierLogo} alt="Certifier" className="h-4 w-auto" />
          </div>
        </div>

        {/* RIGHT: photo collage */}
        <div className="relative mx-auto aspect-[10/11] w-full max-w-[540px]">
          <img
            src={heroMain}
            alt="Mother and daughter learning to code together"
            fetchPriority="high"
            decoding="async"
            className="absolute left-[12%] top-[14%] z-0 h-[66%] w-[72%] rounded-[28px] object-cover shadow-[0_24px_60px_-24px_rgba(15,21,51,0.35)]"
          />
          <img
            src={heroTeens}
            alt="Teens building a robot car"
            loading="lazy"
            className="absolute right-0 top-[7%] z-10 aspect-[4/3] w-[36%] rounded-2xl border-4 border-white object-cover shadow-[0_16px_40px_-14px_rgba(15,21,51,0.3)]"
          />
          <img
            src={heroKids}
            alt="Young children learning on a coding floor mat"
            loading="lazy"
            className="absolute bottom-[3%] left-[3%] z-10 aspect-[4/3] w-[38%] rounded-2xl border-4 border-white object-cover shadow-[0_16px_40px_-14px_rgba(15,21,51,0.3)]"
          />

          <FloatCard
            className="left-[-3%] top-[10%]"
            iconBg="bg-[#7C3AED]"
            icon={<Award className="h-5 w-5" />}
            title="Certificate via Certifier"
            subtitle="Verifiable & shareable"
          />
          <FloatCard
            className="bottom-[20%] right-[-2%]"
            iconBg="bg-[#F0522D]"
            icon={<Heart className="h-5 w-5" />}
            title="Personalised Tutor"
            subtitle="Adapts to their pace"
          />
          <FloatCard
            className="bottom-[3%] right-[6%]"
            iconBg="bg-[#0F8F7A]"
            icon={<Clock className="h-5 w-5" />}
            title="20 hours · 6 weeks"
            subtitle="Live classes + project"
          />
        </div>
      </div>
    </section>
  );
}