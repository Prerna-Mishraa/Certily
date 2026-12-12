import { AGE_SKILLS } from "@/lib/certily";
import pictureAlgorithm from "@/assets/certily/make-picture-algorithm.png";
import kidsTablets from "@/assets/certily/step-1-choose.png";
import familyLaptop from "@/assets/certily/hero-main.png";
import kidsFloor from "@/assets/certily/hero-kids-floor.png";
import liveClass from "@/assets/certily/step-2-learn-live.png";
import dataStory from "@/assets/certily/make-data-story.png";
import teensRobot from "@/assets/certily/hero-teens-robot.png";

// Drop-in photos: add pre-p2-block-coding, pre-p3-digital-safety and pre-p5-ai-awareness
// (.png, .webp or .jpg) to src/assets/certily/ and they replace the stand-ins automatically.
const dropIns = import.meta.glob("@/assets/certily/pre-p*.{png,webp,jpg}", {
  eager: true,
  import: "default",
}) as Record<string, string>;

function dropIn(name: string): string | undefined {
  const key = Object.keys(dropIns).find((k) => k.includes(`/${name}.`));
  return key ? dropIns[key] : undefined;
}

// Photos in the same order as the skills of each age page.
export const PHOTOS: Record<string, string[]> = {
  "pre-elementary": [
    pictureAlgorithm,
    dropIn("pre-p2-block-coding") ?? kidsTablets,
    dropIn("pre-p3-digital-safety") ?? familyLaptop,
    kidsFloor,
    dropIn("pre-p5-ai-awareness") ?? liveClass,
  ],
};

export function AgeSkillsSection({ slug }: { slug: string }) {
  const skills = AGE_SKILLS[slug];
  const photos = PHOTOS[slug];
  if (!skills || !photos) return null;

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em]" style={{ color: skills.ink ?? "#C2410C" }}>Skills you’ll build</p>
        <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#0D0C1D] sm:text-4xl">
          {skills.title}
        </h2>
        <p className="mt-3 max-w-2xl text-sm text-[#5A5872] sm:text-base">{skills.intro}</p>

        <div className="skill-tiles mt-10">
          {skills.items.map((s, i) => (
            <a
              key={s.code}
              href={`#${s.code.toLowerCase()}`}
              className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-[0_14px_36px_-20px_rgba(15,21,51,0.35)] transition-all duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B4CF5]"
              style={{ border: "1px solid #EEEBFA" }}
            >
              <div className="relative">
                <img
                  src={photos[i]}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="w-full object-cover"
                  style={{ aspectRatio: "1.45 / 1" }}
                />
                <span
                  className="absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-extrabold"
                  style={{ backgroundColor: skills.accent, color: skills.badgeText }}
                >
                  {s.code}
                </span>
              </div>
              <div className="h-1" style={{ backgroundColor: skills.accent }} />
              <div className="flex-1 px-4 pb-5 pt-4">
                <h3 className="font-display text-[16px] font-bold leading-snug text-[#0D0C1D]">{s.title}</h3>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#5A5872]">{s.body}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}


// Elementary photos. Drop-ins: add el-hero-data, el-hero-robot, el-e4-machines and el-e5-genai
// (.png, .webp or .jpg) to src/assets/certily/ and they replace the stand-ins automatically.
const elDrops = import.meta.glob("@/assets/certily/el-*.{png,webp,jpg}", {
  eager: true,
  import: "default",
}) as Record<string, string>;
function elDrop(name: string): string | undefined {
  const key = Object.keys(elDrops).find((k) => k.includes(`/${name}.`));
  return key ? elDrops[key] : undefined;
}

PHOTOS["elementary"] = [
  kidsTablets,
  elDrop("el-hero-data") ?? dataStory,
  elDrop("el-hero-robot") ?? teensRobot,
  elDrop("el-e4-machines") ?? familyLaptop,
  elDrop("el-e5-genai") ?? liveClass,
];