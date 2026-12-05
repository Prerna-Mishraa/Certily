import { Link } from "@tanstack/react-router";
import fallbackSafety from "@/assets/certily/hero-main.png";

// Drop-in photo: add why-safety.png (or .webp / .jpg) to src/assets/certily/
// and it replaces the stand-in automatically.
const safetyFiles = import.meta.glob("@/assets/certily/why-safety.{png,webp,jpg}", {
  eager: true,
  import: "default",
}) as Record<string, string>;
const safetyPhoto = Object.values(safetyFiles)[0] ?? fallbackSafety;

export function SafetySection() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20">
        <img
          src={safetyPhoto}
          alt="A parent and child using a tablet together, with a protective shield glowing around them"
          loading="lazy"
          decoding="async"
          className="mx-auto aspect-[1.1/1] w-full max-w-[480px] rounded-3xl object-cover shadow-[0_30px_70px_-30px_rgba(15,21,51,0.45)] lg:mx-0"
        />

        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#0F766E]">Safety first</p>
          <h2 className="mt-3 max-w-md font-display text-3xl font-extrabold leading-tight tracking-tight text-[#0D0C1D] sm:text-4xl">
            Safety and responsibility are built into every certification
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#5A5872] sm:text-base">
            Responsible use is assessed in every certification. Our youngest learners explore AI awareness without
            model training or child accounts, and generative AI is taught teacher-mediated and verification-first.
          </p>
          {/* Temporary target: change "to" when the safety page exists */}
          <Link
            to="/about"
            className="mt-6 inline-flex h-11 items-center rounded-full bg-[#0F0E1A] px-6 text-[13px] font-bold text-white transition-colors hover:bg-[#1C1B33]"
          >
            Our safety approach →
          </Link>
        </div>
      </div>
    </section>
  );
}