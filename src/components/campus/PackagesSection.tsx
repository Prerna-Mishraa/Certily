import { Link } from "@tanstack/react-router";
import certificatePhoto from "@/assets/certily/step-3-certificate.png";
import dataStoryPhoto from "@/assets/certily/make-data-story.png";
import capstonePhoto from "@/assets/certily/make-capstone-defence.png";
import workflowPhoto from "@/assets/certily/make-ai-workflow.png";
import fallbackBundle from "@/assets/certily/hero-teens-robot.png";
import fallbackCross from "@/assets/certily/hero-main.png";

// Drop-in photos: add pkg-bundle and pkg-cross-category (.png, .webp or .jpg) to
// src/assets/certily/ and they replace the stand-ins below automatically.
const pkgFiles = import.meta.glob("@/assets/certily/pkg-*.{png,webp,jpg}", {
  eager: true,
  import: "default",
}) as Record<string, string>;

function pkgPhoto(name: string): string | undefined {
  const key = Object.keys(pkgFiles).find((k) => k.includes(`/${name}.`));
  return key ? pkgFiles[key] : undefined;
}

const PACKAGES = [
  { title: "Single Certificate", meta: "1 cert · 20 h", image: certificatePhoto, line: "#FF7A59" },
  { title: "Two-Certificate Bundle", meta: "2 certs · 40 h", image: pkgPhoto("pkg-bundle") ?? fallbackBundle, line: "#FDB92F" },
  { title: "Three-Certificate Pathway", meta: "3 certs · 60 h", image: dataStoryPhoto, line: "#14B8A6" },
  { title: "Full Category Pathway", meta: "5 certs · 100 h + badge", image: capstonePhoto, line: "#2F6BFF" },
  { title: "Cross-Category Progression", meta: "5 certs · 100 h", image: pkgPhoto("pkg-cross-category") ?? fallbackCross, line: "#8B5CF6" },
  { title: "Annual Academy Pass", meta: "Custom", image: workflowPhoto, line: "#0F5C4A" },
];

export function PackagesSection() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#4F3BE0]">Choose how you learn</p>
        <h2 className="mt-3 max-w-xl font-display text-3xl font-extrabold leading-tight tracking-tight text-[#0D0C1D] sm:text-4xl">
          Start with one certification, or plan a whole year
        </h2>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PACKAGES.map((p) => (
            <article
              key={p.title}
              className="overflow-hidden rounded-2xl bg-white shadow-[0_14px_36px_-22px_rgba(15,21,51,0.3)]"
            >
              <img
                src={p.image}
                alt=""
                loading="lazy"
                decoding="async"
                className="w-full object-cover"
                style={{ aspectRatio: "2.2 / 1" }}
              />
              <div className="h-1" style={{ backgroundColor: p.line }} />
              <div className="px-5 pb-5 pt-4">
                <h3 className="font-display text-[17px] font-bold text-[#0D0C1D]">{p.title}</h3>
                <p className="mt-1 text-[13px] text-[#5A5872]">{p.meta}</p>
                <span className="mt-3 inline-block rounded-md border border-[#F2CF5B] bg-[#FFF3C4] px-2 py-1 text-[9px] font-bold uppercase tracking-wide text-[#7A5A00]">
                  Price placeholder
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Temporary target: change "to" when the packages page exists */}
        <Link
          to="/learning/select"
          className="mt-8 inline-flex h-12 items-center rounded-full bg-[#5B4CF5] px-7 text-sm font-bold text-white shadow-[0_12px_30px_-12px_rgba(91,76,245,0.6)] transition-colors hover:bg-[#4A3BE8]"
        >
          Compare packages
        </Link>
      </div>
    </section>
  );
}