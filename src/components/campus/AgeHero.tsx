import { Link } from "@tanstack/react-router";
<<<<<<< Updated upstream
import { Award, Sparkles } from "lucide-react";
=======
import { Award, Code, Sparkles } from "lucide-react";
>>>>>>> Stashed changes
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { AGE_PAGES } from "@/lib/certily";
import kidsFloor from "@/assets/certily/hero-kids-floor.png";
import kidsTablets from "@/assets/certily/step-1-choose.png";
import pictureAlgorithm from "@/assets/certily/make-picture-algorithm.png";
<<<<<<< Updated upstream
=======
import dataStory from "@/assets/certily/make-data-story.png";
import teensRobot from "@/assets/certily/hero-teens-robot.png";

// Drop-in photos for Elementary: add el-hero-robot and el-hero-data (.png, .webp or .jpg)
// to src/assets/certily/ and they replace the stand-ins automatically.
const dropIns = import.meta.glob("@/assets/certily/el-hero-*.{png,webp,jpg}", {
  eager: true,
  import: "default",
}) as Record<string, string>;
function dropIn(name: string): string | undefined {
  const key = Object.keys(dropIns).find((k) => k.includes(`/${name}.`));
  return key ? dropIns[key] : undefined;
}
>>>>>>> Stashed changes

// Photos for each age page: main, small top-right, small bottom-left.
const IMAGES: Record<string, { main: string; topRight: string; bottomLeft: string }> = {
  "pre-elementary": { main: kidsFloor, topRight: kidsTablets, bottomLeft: pictureAlgorithm },
<<<<<<< Updated upstream
=======
  elementary: {
    main: kidsTablets,
    topRight: dropIn("el-hero-robot") ?? teensRobot,
    bottomLeft: dropIn("el-hero-data") ?? dataStory,
  },
};

// Icon and colours of the floating certification card for each age page.
const STYLES: Record<string, { icon: ReactNode; iconColor: string; glow: string }> = {
  "pre-elementary": { icon: <Sparkles className="h-5 w-5" />, iconColor: "#C2410C", glow: "rgba(255,122,89,0.15)" },
  elementary: { icon: <Code className="h-5 w-5" />, iconColor: "#B45309", glow: "rgba(253,185,47,0.22)" },
>>>>>>> Stashed changes
};

function FloatCard({
  icon,
<<<<<<< Updated upstream
  iconBg,
=======
  iconColor,
>>>>>>> Stashed changes
  title,
  subtitle,
  className,
}: {
  icon: ReactNode;
<<<<<<< Updated upstream
  iconBg: string;
=======
  iconColor: string;
>>>>>>> Stashed changes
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
<<<<<<< Updated upstream
      <span className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white sm:h-10 sm:w-10", iconBg)}>
=======
      <span
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white sm:h-10 sm:w-10"
        style={{ backgroundColor: iconColor }}
      >
>>>>>>> Stashed changes
        {icon}
      </span>
      <span className="leading-tight">
        <span className="block text-[12px] font-bold text-[#0D0C1D] sm:text-[13px]">{title}</span>
        <span className="block text-[11px] text-[#5A5872] sm:text-xs">{subtitle}</span>
      </span>
    </div>
  );
}

export function AgeHero({ slug }: { slug: string }) {
  const page = AGE_PAGES[slug];
  const images = IMAGES[slug];
<<<<<<< Updated upstream
  if (!page || !images) return null;

  return (
    <section className="relative overflow-hidden bg-white pb-16 pt-24 sm:pt-28 lg:pb-24 lg:pt-28">
      <div className="pointer-events-none absolute -right-24 top-10 h-96 w-96 rounded-full bg-[#FF7A59]/15 blur-3xl" />
=======
  const style = STYLES[slug];
  if (!page || !images || !style) return null;

  return (
    <section className="relative overflow-hidden bg-white pb-16 pt-24 sm:pt-28 lg:pb-24 lg:pt-28">
      <div
        className="pointer-events-none absolute -right-24 top-10 h-96 w-96 rounded-full blur-3xl"
        style={{ backgroundColor: style.glow }}
      />
>>>>>>> Stashed changes
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-[#FDB92F]/15 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-8">
        {/* LEFT */}
        <div>
          <nav aria-label="Breadcrumb" className="text-xs text-[#5A5872]">
            <Link to="/" className="hover:text-[#0D0C1D]">
              Home
            </Link>
            <span className="mx-1.5" aria-hidden>
              ›
            </span>
            <Link to="/learning" className="hover:text-[#0D0C1D]">
              Who is learning?
            </Link>
            <span className="mx-1.5" aria-hidden>
              ›
            </span>
            <span className="font-bold text-[#0D0C1D]">{page.label}</span>
          </nav>

          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#E4E2F0] bg-white py-1.5 pl-1.5 pr-4 shadow-sm">
            <span className="rounded-full bg-gradient-to-r from-[#FF6B4A] via-[#C026D3] to-[#5B4CF5] px-3 py-1 text-[11px] font-bold text-white">
              Skill-based
            </span>
            <span className="text-xs font-semibold text-[#0D0C1D]">
              {page.label} · {page.range}
            </span>
          </div>

          <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-[#0D0C1D] sm:text-5xl xl:text-[3.6rem]">
            {page.title}
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#5A5872] sm:text-lg">{page.body}</p>

          <div className="mt-6 flex flex-wrap gap-2">
            {page.chips.map((c) => (
              <span
                key={c}
                className="rounded-full border border-[#E4E2F0] bg-white px-3.5 py-1.5 text-xs font-bold text-[#0D0C1D]"
              >
                {c}
              </span>
            ))}
          </div>

          {/* Temporary targets: change "to" when /packages exists */}
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/learning/select"
              className="inline-flex h-12 items-center rounded-full bg-[#5B4CF5] px-7 text-sm font-bold text-white shadow-[0_12px_30px_-12px_rgba(91,76,245,0.6)] transition-colors hover:bg-[#4A3BE8]"
            >
              Compare packages
            </Link>
            <Link
              to="/contact"
              className="inline-flex h-12 items-center rounded-full border border-[#E4E2F0] bg-white px-7 text-sm font-bold text-[#0D0C1D] transition-colors hover:bg-[#F7F8FC]"
            >
              Ask an advisor
            </Link>
          </div>
        </div>

        {/* RIGHT: photo collage */}
        <div className="relative mx-auto aspect-square w-full max-w-[520px]">
          <img
            src={images.main}
            alt={`${page.label} learners working together`}
            fetchPriority="high"
            decoding="async"
            className="absolute left-[4%] top-[8%] z-0 h-[72%] w-[82%] rounded-[28px] object-cover shadow-[0_24px_60px_-24px_rgba(15,21,51,0.35)]"
          />
          <img
            src={images.topRight}
            alt=""
            loading="lazy"
            className="absolute right-0 top-[14%] z-10 aspect-[4/3] w-[34%] rounded-2xl border-4 border-white object-cover shadow-[0_16px_40px_-14px_rgba(15,21,51,0.3)]"
          />
          <img
            src={images.bottomLeft}
            alt=""
            loading="lazy"
            className="absolute bottom-[6%] left-[6%] z-10 aspect-[4/3] w-[36%] rounded-2xl border-4 border-white object-cover shadow-[0_16px_40px_-14px_rgba(15,21,51,0.3)]"
          />

          <FloatCard
            className="left-[-3%] top-[12%]"
<<<<<<< Updated upstream
            iconBg="bg-[#C2410C]"
            icon={<Sparkles className="h-5 w-5" />}
=======
            iconColor={style.iconColor}
            icon={style.icon}
>>>>>>> Stashed changes
            title={page.certCard.title}
            subtitle={page.certCard.sub}
          />
          <FloatCard
            className="bottom-[14%] right-[-2%]"
<<<<<<< Updated upstream
            iconBg="bg-[#7C3AED]"
=======
            iconColor="#7C3AED"
>>>>>>> Stashed changes
            icon={<Award className="h-5 w-5" />}
            title="Certificate via Certifier"
            subtitle="One for each certification"
          />
        </div>
      </div>
    </section>
  );
}