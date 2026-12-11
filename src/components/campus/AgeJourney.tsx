import { Check, Star } from "lucide-react";
import type { ReactNode } from "react";
import pictureAlgorithm from "@/assets/certily/make-picture-algorithm.png";
import kidsTablets from "@/assets/certily/step-1-choose.png";
import kidsFloor from "@/assets/certily/hero-kids-floor.png";
import certificatePhoto from "@/assets/certily/step-3-certificate.png";
import familyLaptop from "@/assets/certily/hero-main.png";
import certifierLogo from "@/assets/certily/certifier-logo.png";

// Drop-in photos: add pre-showcase and pre-outcome (.png, .webp or .jpg) to src/assets/certily/
// and they replace the stand-ins automatically.
const dropIns = import.meta.glob("@/assets/certily/pre-{showcase,outcome}.{png,webp,jpg}", {
  eager: true,
  import: "default",
}) as Record<string, string>;
function dropIn(name: string): string | undefined {
  const key = Object.keys(dropIns).find((k) => k.includes(`/${name}.`));
  return key ? dropIns[key] : undefined;
}

const PEACH = "#FFF1EB";

const ORDER: Record<
  string,
  { title: string; intro: string; steps: { step: string; title: string; body: string; image: string; bg: string; badge?: boolean }[] }
> = {
  "pre-elementary": {
    title: "P1 → choose P2/P3 → choose P4/P5",
    intro: "Buy one or several; the full pathway is optional.",
    steps: [
      { step: "Step 1", title: "P1", body: "Start here: Playful Algorithms and Patterns", image: pictureAlgorithm, bg: "#FFFFFF" },
      { step: "Step 2", title: "P2 or P3", body: "Choose: Creative Coding with Blocks · Digital Safety and Smart Devices", image: kidsTablets, bg: PEACH },
      { step: "Step 3", title: "P4 or P5", body: "Choose: Early Robotics and Logic · AI Around Us: People, Pictures and Voices", image: kidsFloor, bg: "#FFFFFF" },
      { step: "Step 4", title: "Showcase", body: "Category completion and badge (full pathway)", image: dropIn("pre-showcase") ?? certificatePhoto, bg: "linear-gradient(135deg,#FFF1EB,#FFE3EE)", badge: true },
    ],
  },
};

const OUTCOME: Record<
  string,
  { kicker: string; title: string; intro: string; items: { code: string; text: string }[]; image: string }
> = {
  "pre-elementary": {
    kicker: "Portfolio outcome",
    title: "What your learner finishes with",
    intro: "Pattern/algorithm artefacts, block project, safety role-play, robotics/AI awareness.",
    items: [
      { code: "P1", text: "Picture algorithm, sorting task, oral explanation" },
      { code: "P2", text: "Working block project, annotated sequence, show-and-tell" },
      { code: "P3", text: "Safe-use routine, role-play, poster" },
      { code: "P4", text: "Robot route, explanation, observation" },
      { code: "P5", text: "Sort examples into human/machine/both; explain checking" },
    ],
    image: dropIn("pre-outcome") ?? familyLaptop,
  },
};

export function AgeOrderSection({ slug }: { slug: string }) {
  const d = ORDER[slug];
  if (!d) return null;
  return (
    <section className="bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#C2410C]">Recommended order</p>
        <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#0D0C1D] sm:text-4xl">
          {d.title}
        </h2>
        <p className="mt-3 text-sm text-[#5A5872] sm:text-base">{d.intro}</p>

        <div
          className="mt-8 overflow-hidden rounded-2xl"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 250px), 1fr))",
            gap: 1,
            background: "#E7E3F7",
            border: "1px solid #E7E3F7",
          }}
        >
          {d.steps.map((s) => (
            <div key={s.step} className="flex flex-col" style={{ background: s.bg }}>
              <div className="relative">
                <img
                  src={s.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="w-full object-cover"
                  style={{ aspectRatio: "2.6 / 1" }}
                />
                {s.badge && (
                  <span
                    aria-hidden
                    className="absolute -bottom-1 right-3 flex h-12 w-12 items-center justify-center rounded-full p-[3px]"
                    style={{ background: "conic-gradient(#FF6B4A,#FDB92F,#14B8A6,#2F6BFF,#8B5CF6,#FF6B4A)" }}
                  >
                    <span className="flex h-full w-full flex-col items-center justify-center rounded-full bg-[#1A1145] text-white">
                      <Star className="h-3 w-3 fill-[#FDB92F] text-[#FDB92F]" />
                      <span className="text-[6px] font-extrabold tracking-wider">BADGE</span>
                    </span>
                  </span>
                )}
              </div>
              <div className="p-4">
                <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#8E8BB0]">{s.step}</p>
                <p className="mt-1.5 font-display text-[16px] font-extrabold text-[#0D0C1D]">{s.title}</p>
                <p className="mt-1.5 text-[11.5px] leading-relaxed text-[#5A5872]">{s.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AgeOutcomeSection({ slug }: { slug: string }) {
  const d = OUTCOME[slug];
  if (!d) return null;
  return (
    <section className="py-16 sm:py-20" style={{ backgroundColor: PEACH }}>
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20">
        <img
          src={d.image}
          alt="A parent and child learning to code together"
          loading="lazy"
          decoding="async"
          className="mx-auto w-full max-w-[500px] rounded-3xl object-cover shadow-[0_30px_70px_-30px_rgba(15,21,51,0.45)] lg:mx-0"
          style={{ aspectRatio: "1.12 / 1" }}
        />
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#C2410C]">{d.kicker}</p>
          <h2 className="mt-3 max-w-md font-display text-3xl font-extrabold leading-tight tracking-tight text-[#0D0C1D] sm:text-4xl">
            {d.title}
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#5A5872] sm:text-base">{d.intro}</p>

          <ul className="mt-5 space-y-2.5">
            {d.items.map((it): ReactNode => (
              <li key={it.code} className="flex items-start gap-3 text-[13px] text-[#0D0C1D]">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#DDF7F3]">
                  <Check className="h-3 w-3 text-[#0F9F8F]" />
                </span>
                <span>
                  <strong className="font-bold">{it.code}:</strong> {it.text}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-6 inline-flex items-center gap-3 rounded-xl bg-[#1A1145] px-3.5 py-2">
            <span className="text-[8px] font-semibold uppercase leading-tight tracking-[0.12em] text-white/80">
              Certificates
              <br />
              issued via
            </span>
            <img src={certifierLogo} alt="Certifier" className="h-3.5 w-auto" />
          </div>
        </div>
      </div>
    </section>
  );
}