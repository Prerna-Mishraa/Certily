import { Link } from "@tanstack/react-router";
import fallbackPhoto from "@/assets/certily/hero-teens-robot.png";

// Drop-in photo: add frameworks-photo.png (or .webp / .jpg) to src/assets/certily/
// and it replaces the stand-in automatically.
const photoFiles = import.meta.glob("@/assets/certily/frameworks-photo.{png,webp,jpg}", {
  eager: true,
  import: "default",
}) as Record<string, string>;
const frameworksPhoto = Object.values(photoFiles)[0] ?? fallbackPhoto;

const FRAMEWORKS = [
  { label: "CSTA & AI4K12", border: "#FF6B4A" },
  { label: "England Computing", border: "#FDB92F" },
  { label: "CBSE", border: "#14B8A6" },
  { label: "DigComp", border: "#2F6BFF" },
  { label: "IB", border: "#8B5CF6" },
  { label: "Cambridge International", border: "#14B8A6" },
  { label: "Pearson Edexcel", border: "#FF6B4A" },
  { label: "AP / College Board", border: "#FDB92F" },
  { label: "Australia Digital Technologies", border: "#14B8A6" },
  { label: "UNESCO AI", border: "#2F6BFF" },
];

export function FrameworksSection() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
        <img
          src={frameworksPhoto}
          alt="Students working together on laptops around a globe in a school library"
          loading="lazy"
          decoding="async"
          className="mx-auto w-full max-w-[500px] rounded-3xl object-cover shadow-[0_30px_70px_-30px_rgba(15,21,51,0.45)] lg:mx-0"
          style={{ aspectRatio: "1.1 / 1" }}
        />

        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#4F3BE0]">
            Curriculum aligned with leading global education standards
          </p>
          <h2 className="mt-3 max-w-lg font-display text-3xl font-extrabold leading-tight tracking-tight text-[#0D0C1D] sm:text-4xl">
            Designed around the overlap of major frameworks
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#5A5872] sm:text-base">
            Every certification carries a syllabus-alignment intent, mapped against ten frameworks used by schools
            around the world.
          </p>

          <div className="mt-6 flex flex-wrap gap-2.5">
            {FRAMEWORKS.map((f) => (
              <span
                key={f.label}
                className="rounded-full border-[1.5px] bg-white px-3.5 py-1.5 text-xs font-bold text-[#0D0C1D]"
                style={{ borderColor: f.border }}
              >
                {f.label}
              </span>
            ))}
          </div>

          <div className="mt-6 flex gap-3 rounded-xl border border-[#F2D272] bg-[#FFF6D6] p-4">
            <span
              aria-hidden
              className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FDB92F] text-sm font-extrabold text-white"
            >
              !
            </span>
            <p className="text-xs leading-relaxed text-[#6B5300]">
              <strong className="font-bold text-[#3B2A00]">Coverage mapping, not a formal equivalency claim.</strong>{" "}
              This is a common-core coverage matrix. Local board examinations remain outside the Certily certificate
              unless separately approved.
            </p>
          </div>

          {/* Temporary target: change "to" when the crosswalk page exists */}
          <Link
            to="/learning"
            className="mt-6 inline-flex h-11 items-center rounded-full bg-[#0F0E1A] px-6 text-[13px] font-bold text-white transition-colors hover:bg-[#1C1B33]"
          >
            See the curriculum crosswalk →
          </Link>
        </div>
      </div>
    </section>
  );
}